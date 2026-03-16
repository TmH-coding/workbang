import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsEnum, IsUUID } from 'class-validator';
import { PaginationDto } from '../../common/dto/pagination.dto';
import {
  CommissionStatus,
  CommissionRuleType,
} from '../entities/commission.entity';

export class QueryCommissionDto extends PaginationDto {
  @ApiPropertyOptional({ description: '经纪人ID' })
  @IsOptional()
  @IsUUID()
  agentId?: string;

  @ApiPropertyOptional({ description: '状态', enum: CommissionStatus })
  @IsOptional()
  @IsEnum(CommissionStatus)
  status?: CommissionStatus;

  @ApiPropertyOptional({ description: '计算规则', enum: CommissionRuleType })
  @IsOptional()
  @IsEnum(CommissionRuleType)
  ruleType?: CommissionRuleType;
}
