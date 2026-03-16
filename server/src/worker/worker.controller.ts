import {
  Controller,
  Get,
  Post,
  Patch,
  Body,
  Param,
  Query,
  UseGuards,
  ParseUUIDPipe,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiBearerAuth,
  ApiParam,
} from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { WorkerService } from './worker.service';
import { CreateWorkerDto } from './dto/create-worker.dto';
import { UpdateWorkerDto } from './dto/update-worker.dto';
import { QueryWorkerDto } from './dto/query-worker.dto';
import { WorkerStatus } from './entities/worker.entity';

@ApiTags('工人管理')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'), RolesGuard)
@Controller('workers')
export class WorkerController {
  constructor(private readonly workerService: WorkerService) {}

  @Post()
  @ApiOperation({ summary: '完善工人档案' })
  @Roles('worker')
  create(
    @CurrentUser('id') userId: string,
    @Body() dto: CreateWorkerDto,
  ) {
    return this.workerService.create(userId, dto);
  }

  @Get()
  @ApiOperation({ summary: '工人列表（分页+筛选）' })
  @Roles('agent')
  findAll(@Query() query: QueryWorkerDto) {
    return this.workerService.findAll(query);
  }

  @Get(':id')
  @ApiOperation({ summary: '获取工人详情' })
  @ApiParam({ name: 'id', description: '工人 ID' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.workerService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: '更新工人信息' })
  @ApiParam({ name: 'id', description: '工人 ID' })
  @Roles('worker')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateWorkerDto,
  ) {
    return this.workerService.update(id, dto);
  }

  @Patch(':id/status')
  @ApiOperation({ summary: '变更工人状态' })
  @ApiParam({ name: 'id', description: '工人 ID' })
  @Roles('agent')
  updateStatus(
    @Param('id', ParseUUIDPipe) id: string,
    @Body('status') status: WorkerStatus,
  ) {
    return this.workerService.updateStatus(id, status);
  }

  @Get(':id/credit')
  @ApiOperation({ summary: '获取工人信用分详情' })
  @ApiParam({ name: 'id', description: '工人 ID' })
  getCreditDetail(@Param('id', ParseUUIDPipe) id: string) {
    return this.workerService.getCreditDetail(id);
  }
}
