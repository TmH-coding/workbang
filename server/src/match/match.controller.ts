import {
  Controller,
  Get,
  Post,
  Patch,
  Param,
  Body,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { MatchService } from './match.service';
import { CreateMatchDto } from './dto/create-match.dto';
import { UpdateMatchStatusDto } from './dto/update-match-status.dto';
import { QueryMatchDto } from './dto/query-match.dto';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Roles } from '../common/decorators/roles.decorator';
import { RolesGuard } from '../common/guards/roles.guard';

@ApiTags('匹配管理')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'), RolesGuard)
@Controller('matches')
export class MatchController {
  constructor(private readonly matchService: MatchService) {}

  @Post()
  @Roles('worker')
  @ApiOperation({ summary: '工人申请岗位' })
  async create(
    @CurrentUser('id') workerId: string,
    @Body() dto: CreateMatchDto,
  ) {
    return this.matchService.create(workerId, dto);
  }

  @Get('todos')
  @Roles('agent')
  @ApiOperation({ summary: '经纪人待办列表' })
  async getTodos(@CurrentUser('id') agentId: string) {
    return this.matchService.getTodos(agentId);
  }

  @Get('stats')
  @Roles('agent')
  @ApiOperation({ summary: '经纪人匹配统计' })
  async getStats(@CurrentUser('id') agentId: string) {
    return this.matchService.getStats(agentId);
  }

  @Get()
  @ApiOperation({ summary: '匹配列表（分页+筛选）' })
  async findAll(@Query() query: QueryMatchDto) {
    return this.matchService.findAll(query);
  }

  @Get(':id')
  @ApiOperation({ summary: '匹配详情' })
  async findOne(@Param('id') id: string) {
    return this.matchService.findOne(id);
  }

  @Patch(':id/status')
  @Roles('agent')
  @ApiOperation({ summary: '更新匹配状态' })
  async updateStatus(
    @Param('id') id: string,
    @Body() dto: UpdateMatchStatusDto,
  ) {
    return this.matchService.updateStatus(id, dto);
  }
}
