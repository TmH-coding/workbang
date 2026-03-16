import {
  Controller,
  Get,
  Patch,
  Body,
  Param,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { AgentService } from './agent.service';
import { UpdateAgentDto } from './dto/update-agent.dto';
import { PaginationDto } from '../common/dto/pagination.dto';

@ApiTags('经纪人')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'), RolesGuard)
@Controller('agents')
export class AgentController {
  constructor(private readonly agentService: AgentService) {}

  @Get('me')
  @Roles('agent')
  @ApiOperation({ summary: '获取当前经纪人信息' })
  async getProfile(@CurrentUser('id') id: string) {
    return this.agentService.findOne(id);
  }

  @Patch('me')
  @Roles('agent')
  @ApiOperation({ summary: '更新经纪人资料' })
  async updateProfile(
    @CurrentUser('id') id: string,
    @Body() dto: UpdateAgentDto,
  ) {
    return this.agentService.update(id, dto);
  }

  @Get('dashboard')
  @Roles('agent')
  @ApiOperation({ summary: '经纪人仪表盘数据' })
  async getDashboard(@CurrentUser('id') id: string) {
    return this.agentService.getDashboard(id);
  }

  @Get()
  @Roles('admin')
  @ApiOperation({ summary: '经纪人列表（管理员）' })
  async findAll(@Query() query: PaginationDto) {
    return this.agentService.findAll(query);
  }

  @Get(':id')
  @Roles('admin')
  @ApiOperation({ summary: '经纪人详情（管理员）' })
  async findOne(@Param('id') id: string) {
    return this.agentService.findOne(id);
  }
}
