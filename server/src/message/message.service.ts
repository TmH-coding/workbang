import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Message, MessageType } from './entities/message.entity';

@Injectable()
export class MessageService {
  constructor(
    @InjectRepository(Message)
    private messageRepo: Repository<Message>,
  ) {}

  // Generate conversation ID from worker + agent
  private getConversationId(workerId: string, agentId: string): string {
    return [workerId, agentId].sort().join('_');
  }

  // Send a message
  async send(data: {
    workerId: string;
    agentId: string;
    senderRole: string;
    senderId: string;
    content: string;
    type?: MessageType;
  }) {
    const conversationId = this.getConversationId(data.workerId, data.agentId);
    const message = this.messageRepo.create({
      conversationId,
      workerId: data.workerId,
      agentId: data.agentId,
      senderRole: data.senderRole,
      senderId: data.senderId,
      content: data.content,
      type: data.type || MessageType.TEXT,
    });
    return this.messageRepo.save(message);
  }

  // Get conversation list for a user
  async getConversations(userId: string, role: string) {
    const field = role === 'worker' ? 'workerId' : 'agentId';

    // Get latest message per conversation
    const subQuery = this.messageRepo
      .createQueryBuilder('m')
      .select('m.conversationId', 'convId')
      .addSelect('MAX(m.createdAt)', 'maxDate')
      .where(`m.${field} = :userId`, { userId })
      .groupBy('m.conversationId');

    const conversations = await this.messageRepo
      .createQueryBuilder('msg')
      .innerJoin(
        `(${subQuery.getQuery()})`,
        'latest',
        'msg.conversationId = latest.convId AND msg.createdAt = latest.maxDate',
      )
      .setParameters(subQuery.getParameters())
      .leftJoinAndSelect('msg.worker', 'worker')
      .leftJoinAndSelect('msg.agent', 'agent')
      .orderBy('msg.createdAt', 'DESC')
      .getMany();

    // Count unread per conversation
    const result: any[] = [];
    for (const msg of conversations) {
      const unreadCount = await this.messageRepo.count({
        where: {
          conversationId: msg.conversationId,
          isRead: false,
          senderRole: role === 'worker' ? 'agent' : 'worker',
        },
      });
      result.push({
        conversationId: msg.conversationId,
        lastMessage: msg.content,
        lastMessageTime: msg.createdAt,
        unreadCount,
        worker: msg.worker
          ? { id: msg.worker.id, name: msg.worker.name, avatar: msg.worker.avatar }
          : null,
        agent: msg.agent
          ? { id: msg.agent.id, name: msg.agent.name, avatar: msg.agent.avatar }
          : null,
      });
    }

    return result;
  }

  // Get chat history
  async getHistory(conversationId: string, page = 1, pageSize = 30) {
    const [items, total] = await this.messageRepo.findAndCount({
      where: { conversationId },
      order: { createdAt: 'DESC' },
      skip: (page - 1) * pageSize,
      take: pageSize,
    });

    return {
      items: items.reverse(),
      total,
      page,
      pageSize,
    };
  }

  // Mark messages as read
  async markAsRead(conversationId: string, readerRole: string) {
    const senderRole = readerRole === 'worker' ? 'agent' : 'worker';
    await this.messageRepo.update(
      { conversationId, senderRole, isRead: false },
      { isRead: true },
    );
  }
}
