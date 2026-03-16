import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Worker } from '../../worker/entities/worker.entity';
import { Agent } from '../../agent/entities/agent.entity';

export enum MessageType {
  TEXT = 'text',
  IMAGE = 'image',
  SYSTEM = 'system',
}

@Entity('messages')
export class Message {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 100, comment: '会话ID (worker_id + agent_id 组合)' })
  conversationId: string;

  @Column({ nullable: true, comment: '工人ID' })
  workerId: string;

  @ManyToOne(() => Worker, (worker) => worker.messages)
  @JoinColumn({ name: 'workerId' })
  worker: Worker;

  @Column({ nullable: true, comment: '经纪人ID' })
  agentId: string;

  @ManyToOne(() => Agent, (agent) => agent.messages)
  @JoinColumn({ name: 'agentId' })
  agent: Agent;

  @Column({ length: 20, comment: '发送者角色: worker/agent/system' })
  senderRole: string;

  @Column({ comment: '发送者ID' })
  senderId: string;

  @Column({
    type: 'enum',
    enum: MessageType,
    default: MessageType.TEXT,
    comment: '消息类型',
  })
  type: MessageType;

  @Column({ type: 'text', comment: '消息内容' })
  content: string;

  @Column({ type: 'boolean', default: false, comment: '是否已读' })
  isRead: boolean;

  @CreateDateColumn({ comment: '创建时间' })
  createdAt: Date;
}
