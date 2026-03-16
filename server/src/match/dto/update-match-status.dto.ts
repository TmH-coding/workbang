import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsString } from 'class-validator';
import { MatchStatus } from '../entities/match.entity';

export class UpdateMatchStatusDto {
  @ApiProperty({ description: '目标状态', enum: MatchStatus })
  @IsEnum(MatchStatus, { message: '状态值不合法' })
  status: MatchStatus;

  @ApiPropertyOptional({ description: '备注' })
  @IsOptional()
  @IsString()
  remark?: string;
}
