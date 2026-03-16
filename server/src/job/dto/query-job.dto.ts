import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsOptional, IsString, IsInt, IsEnum, Min } from 'class-validator';
import { PaginationDto } from '../../common/dto/pagination.dto';
import { JobStatus } from '../entities/job.entity';

export class QueryJobDto extends PaginationDto {
  @ApiPropertyOptional({ description: '工种筛选', example: '普工' })
  @IsOptional()
  @IsString()
  jobType?: string;

  @ApiPropertyOptional({ description: '状态筛选', enum: JobStatus })
  @IsOptional()
  @IsEnum(JobStatus)
  status?: JobStatus;

  @ApiPropertyOptional({ description: '最低薪资筛选', example: 5000 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  salaryMin?: number;

  @ApiPropertyOptional({ description: '最高薪资筛选', example: 10000 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  salaryMax?: number;

  @ApiPropertyOptional({ description: '地区关键词', example: '深圳' })
  @IsOptional()
  @IsString()
  location?: string;

  @ApiPropertyOptional({ description: '经纪人ID筛选' })
  @IsOptional()
  @IsString()
  agentId?: string;

  @ApiPropertyOptional({ description: '标题关键词搜索', example: '普工' })
  @IsOptional()
  @IsString()
  keyword?: string;
}
