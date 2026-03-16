import {
  Controller,
  Get,
  Post,
  Patch,
  Body,
  Param,
  Query,
  UseGuards,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiBearerAuth,
  ApiParam,
} from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { JobService, UpdateJobDto } from './job.service';
import { CreateJobDto } from './dto/create-job.dto';
import { QueryJobDto } from './dto/query-job.dto';
import { JobStatus } from './entities/job.entity';
import { Roles } from '../common/decorators/roles.decorator';
import { RolesGuard } from '../common/guards/roles.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@ApiTags('岗位管理')
@Controller('jobs')
export class JobController {
  constructor(private readonly jobService: JobService) {}

  @Post()
  @ApiOperation({ summary: '发布岗位' })
  @ApiBearerAuth()
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('agent')
  async create(
    @CurrentUser('id') agentId: string,
    @Body() dto: CreateJobDto,
  ) {
    return this.jobService.create(agentId, dto);
  }

  @Get()
  @ApiOperation({ summary: '岗位列表（支持筛选）' })
  async findAll(@Query() query: QueryJobDto) {
    return this.jobService.findAll(query);
  }

  @Get('recommend')
  @ApiOperation({ summary: '推荐岗位（工人端）' })
  @ApiBearerAuth()
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('worker')
  async recommend(@CurrentUser('id') workerId: string) {
    return this.jobService.recommend(workerId);
  }

  @Get(':id')
  @ApiOperation({ summary: '岗位详情' })
  @ApiParam({ name: 'id', description: '岗位ID' })
  async findOne(@Param('id') id: string) {
    return this.jobService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: '更新岗位' })
  @ApiBearerAuth()
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('agent')
  @ApiParam({ name: 'id', description: '岗位ID' })
  async update(@Param('id') id: string, @Body() dto: UpdateJobDto) {
    return this.jobService.update(id, dto);
  }

  @Patch(':id/status')
  @ApiOperation({ summary: '更新岗位状态' })
  @ApiBearerAuth()
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('agent')
  @ApiParam({ name: 'id', description: '岗位ID' })
  async updateStatus(
    @Param('id') id: string,
    @Body('status') status: JobStatus,
  ) {
    return this.jobService.updateStatus(id, status);
  }
}
