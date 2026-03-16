import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsString } from 'class-validator';
import { PaginationDto } from '../../common/dto/pagination.dto';
import { MatchStatus } from '../entities/match.entity';

export class QueryMatchDto extends PaginationDto {
  @ApiPropertyOptional({ description: '工人ID' })
  @IsOptional()
  @IsString()
  workerId?: string;

  @ApiPropertyOptional({ description: '经纪人ID' })
  @IsOptional()
  @IsString()
  agentId?: string;

  @ApiPropertyOptional({ description: '岗位ID' })
  @IsOptional()
  @IsString()
  jobId?: string;

  @ApiPropertyOptional({ description: '状态', enum: MatchStatus })
  @IsOptional()
  @IsEnum(MatchStatus, { message: '状态值不合法' })
  status?: MatchStatus;
}
