import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsObject,
  MaxLength,
  ValidateNested,
  IsNumber,
  IsArray,
  IsIn,
} from 'class-validator';
import { Type } from 'class-transformer';

class CommissionStep {
  @ApiProperty({ description: '天数', example: 30 })
  @IsNumber()
  days: number;

  @ApiProperty({ description: '佣金金额', example: 500 })
  @IsNumber()
  amount: number;
}

class CommissionRuleDto {
  @ApiProperty({ description: '佣金类型', example: 'fixed', enum: ['fixed', 'step'] })
  @IsString()
  @IsIn(['fixed', 'step'])
  type: string;

  @ApiPropertyOptional({ description: '固定佣金金额', example: 1000 })
  @IsOptional()
  @IsNumber()
  amount?: number;

  @ApiPropertyOptional({ description: '阶梯佣金规则', type: [CommissionStep] })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CommissionStep)
  steps?: CommissionStep[];
}

export class CreateCompanyDto {
  @ApiProperty({ description: '企业名称', example: '某某科技有限公司' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name: string;

  @ApiPropertyOptional({ description: '行业', example: '制造业' })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  industry?: string;

  @ApiProperty({ description: '联系人姓名', example: '张三' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  contactName: string;

  @ApiProperty({ description: '联系人电话', example: '13800138000' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(20)
  contactPhone: string;

  @ApiPropertyOptional({ description: '企业地址', example: '北京市朝阳区xx路xx号' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  address?: string;

  @ApiPropertyOptional({ description: '佣金规则', type: CommissionRuleDto })
  @IsOptional()
  @IsObject()
  @ValidateNested()
  @Type(() => CommissionRuleDto)
  commissionRule?: CommissionRuleDto;

  @ApiPropertyOptional({ description: '企业logo URL', example: 'https://example.com/logo.png' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  logo?: string;

  @ApiPropertyOptional({ description: '企业规模', example: '100-500人' })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  scale?: string;
}
