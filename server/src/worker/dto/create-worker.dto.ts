import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  IsEnum,
  IsInt,
  IsArray,
  IsOptional,
  Min,
  Max,
  ArrayMinSize,
} from 'class-validator';
import { Gender, Education } from '../entities/worker.entity';

export class CreateWorkerDto {
  @ApiProperty({ description: '姓名', example: '张三' })
  @IsString()
  @IsNotEmpty({ message: '姓名不能为空' })
  name: string;

  @ApiProperty({ description: '性别', enum: Gender, example: Gender.MALE })
  @IsEnum(Gender, { message: '性别必须是 male 或 female' })
  gender: Gender;

  @ApiProperty({ description: '年龄', example: 25 })
  @IsInt({ message: '年龄必须是整数' })
  @Min(16, { message: '年龄不能小于16' })
  @Max(65, { message: '年龄不能大于65' })
  age: number;

  @ApiProperty({ description: '学历', enum: Education, example: Education.HIGH })
  @IsEnum(Education, { message: '学历值不合法' })
  education: Education;

  @ApiProperty({
    description: '技能标签',
    type: [String],
    example: ['电焊', '叉车'],
  })
  @IsArray({ message: '技能必须是数组' })
  @ArrayMinSize(1, { message: '至少填写一项技能' })
  @IsString({ each: true, message: '每项技能必须是字符串' })
  skills: string[];

  @ApiProperty({ description: '期望最低薪资（元/月）', example: 5000 })
  @IsInt({ message: '期望最低薪资必须是整数' })
  @Min(0)
  expectedSalaryMin: number;

  @ApiProperty({ description: '期望最高薪资（元/月）', example: 8000 })
  @IsInt({ message: '期望最高薪资必须是整数' })
  @Min(0)
  expectedSalaryMax: number;

  @ApiProperty({ description: '期望工作地', example: '深圳' })
  @IsString()
  @IsNotEmpty({ message: '期望工作地不能为空' })
  expectedLocation: string;

  @ApiPropertyOptional({ description: '可到岗时间', example: '随时' })
  @IsOptional()
  @IsString()
  availableDate: string;
}
