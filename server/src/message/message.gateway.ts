import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { MessageService } from './message.service';

@WebSocketGateway({
  cors: { origin: '*' },
  namespace: '/chat',
})
export class MessageGateway
  implements OnGatewayConnection, OnGatewayDisconnect
{
  @WebSocketServer()
  server: Server;

  // userId -> socketId mapping
  private userSockets = new Map<string, string>();

  constructor(private messageService: MessageService) {}

  handleConnection(client: Socket) {
    const userId = client.handshake.query.userId as string;
    if (userId) {
      this.userSockets.set(userId, client.id);
      console.log(`[WS] User connected: ${userId}`);
    }
  }

  handleDisconnect(client: Socket) {
    const userId = client.handshake.query.userId as string;
    if (userId) {
      this.userSockets.delete(userId);
      console.log(`[WS] User disconnected: ${userId}`);
    }
  }

  @SubscribeMessage('send_message')
  async handleMessage(
    @MessageBody()
    data: {
      workerId: string;
      agentId: string;
      senderRole: string;
      senderId: string;
      content: string;
    },
    @ConnectedSocket() client: Socket,
  ) {
    // Save to database
    const message = await this.messageService.send(data);

    // Determine recipient
    const recipientId =
      data.senderRole === 'worker' ? data.agentId : data.workerId;
    const recipientSocketId = this.userSockets.get(recipientId);

    // Push to recipient if online
    if (recipientSocketId) {
      this.server.to(recipientSocketId).emit('new_message', {
        id: message.id,
        conversationId: message.conversationId,
        senderRole: message.senderRole,
        senderId: message.senderId,
        content: message.content,
        type: message.type,
        createdAt: message.createdAt,
      });
    }

    // Acknowledge sender
    return {
      id: message.id,
      conversationId: message.conversationId,
      createdAt: message.createdAt,
    };
  }

  @SubscribeMessage('read_message')
  async handleRead(
    @MessageBody() data: { conversationId: string; readerRole: string },
  ) {
    await this.messageService.markAsRead(data.conversationId, data.readerRole);

    // Notify the other party
    return { success: true };
  }
}
