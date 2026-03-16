import { PartialType } from '@nestjs/swagger';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';
import { CreateWorkerDto } from './create-worker.dto';

export class WorkHistoryItem {
  @ApiPropertyOptional({ description: '公司名称', example: '富士康' })
  @IsString()
  company: string;

  @ApiPropertyOptional({ description: '职位', example: '普工' })
  @IsString()
  position: string;

  @ApiPropertyOptional({ description: '开始日期', example: '2023-01' })
  @IsString()
  startDate: string;

  @ApiPropertyOptional({ description: '结束日期', example: '2024-06' })
  @IsString()
  endDate: string;

  @ApiPropertyOptional({ description: '工作时长', example: '1年6个月' })
  @IsString()
  duration: string;
}

export class UpdateWorkerDto extends PartialType(CreateWorkerDto) {
  @ApiPropertyOptional({
    description: '工作经历',
    type: [WorkHistoryItem],
  })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => WorkHistoryItem)
  workHistory?: WorkHistoryItem[];
}
