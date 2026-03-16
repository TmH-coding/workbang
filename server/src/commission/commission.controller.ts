import {
  Controller,
  Get,
  Param,
  Patch,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { CommissionService } from './commission.service';
import { QueryCommissionDto } from './dto/query-commission.dto';

@ApiTags('佣金管理')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'), RolesGuard)
@Controller('commissions')
export class CommissionController {
  constructor(private readonly commissionService: CommissionService) {}

  @Get()
  @Roles('agent')
  @ApiOperation({ summary: '佣金列表' })
  async findAll(
    @Query() query: QueryCommissionDto,
    @CurrentUser('id') agentId: string,
  ) {
    query.agentId = agentId;
    return this.commissionService.findAll(query);
  }

  @Get('stats')
  @Roles('agent')
  @ApiOperation({ summary: '佣金统计' })
  async getStats(@CurrentUser('id') agentId: string) {
    return this.commissionService.getStats(agentId);
  }

  @Get(':id')
  @ApiOperation({ summary: '佣金详情' })
  async findOne(@Param('id') id: string) {
    return this.commissionService.findOne(id);
  }

  @Patch(':id/confirm')
  @Roles('agent')
  @ApiOperation({ summary: '确认佣金' })
  async confirm(@Param('id') id: string) {
    return this.commissionService.confirm(id);
  }

  @Patch(':id/settle')
  @Roles('admin')
  @ApiOperation({ summary: '结算佣金' })
  async settle(@Param('id') id: string) {
    return this.commissionService.settle(id);
  }
}
