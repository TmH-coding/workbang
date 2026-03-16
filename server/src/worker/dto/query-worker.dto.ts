import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsString } from 'class-validator';
import { PaginationDto } from '../../common/dto/pagination.dto';
import { WorkerStatus } from '../entities/worker.entity';

export class QueryWorkerDto extends PaginationDto {
  @ApiPropertyOptional({ description: '工人状态', enum: WorkerStatus })
  @IsOptional()
  @IsEnum(WorkerStatus)
  status?: WorkerStatus;

  @ApiPropertyOptional({ description: '技能筛选', example: '电焊' })
  @IsOptional()
  @IsString()
  skill?: string;

  @ApiPropertyOptional({ description: '地区筛选', example: '深圳' })
  @IsOptional()
  @IsString()
  location?: string;

  @ApiPropertyOptional({ description: '姓名关键字搜索', example: '张' })
  @IsOptional()
  @IsString()
  keyword?: string;
}
