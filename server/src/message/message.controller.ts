import {
  Controller,
  Get,
  Post,
  Param,
  Query,
  Body,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { MessageService } from './message.service';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@ApiTags('消息')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('messages')
export class MessageController {
  constructor(private readonly messageService: MessageService) {}

  @Get('conversations')
  @ApiOperation({ summary: '获取会话列表' })
  async getConversations(
    @CurrentUser('id') userId: string,
    @CurrentUser('role') role: string,
  ) {
    return this.messageService.getConversations(userId, role);
  }

  @Get(':conversationId')
  @ApiOperation({ summary: '获取聊天记录' })
  async getHistory(
    @Param('conversationId') conversationId: string,
    @Query('page') page?: number,
    @Query('pageSize') pageSize?: number,
  ) {
    return this.messageService.getHistory(
      conversationId,
      page || 1,
      pageSize || 30,
    );
  }

  @Post()
  @ApiOperation({ summary: '发送消息（HTTP回退通道）' })
  async sendMessage(
    @Body()
    body: {
      workerId: string;
      agentId: string;
      content: string;
    },
    @CurrentUser('id') senderId: string,
    @CurrentUser('role') senderRole: string,
  ) {
    return this.messageService.send({
      workerId: body.workerId,
      agentId: body.agentId,
      senderRole: senderRole,
      senderId: senderId,
      content: body.content,
    });
  }

  @Post(':conversationId/read')
  @ApiOperation({ summary: '标记消息已读' })
  async markAsRead(
    @Param('conversationId') conversationId: string,
    @CurrentUser('role') role: string,
  ) {
    await this.messageService.markAsRead(conversationId, role);
    return { success: true };
  }
}
