import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsString,
  IsNotEmpty,
  IsInt,
  IsOptional,
  IsArray,
  ValidateNested,
  Min,
  MaxLength,
} from 'class-validator';

export class JobRequirementsDto {
  @ApiPropertyOptional({ description: '最小年龄', example: 18 })
  @IsOptional()
  @IsInt()
  @Min(0)
  ageMin?: number;

  @ApiPropertyOptional({ description: '最大年龄', example: 45 })
  @IsOptional()
  @IsInt()
  @Min(0)
  ageMax?: number;

  @ApiPropertyOptional({ description: '性别要求', example: 'male' })
  @IsOptional()
  @IsString()
  gender?: string;

  @ApiPropertyOptional({ description: '学历要求', example: 'junior_high' })
  @IsOptional()
  @IsString()
  education?: string;

  @ApiPropertyOptional({ description: '经验要求', example: '1年以上' })
  @IsOptional()
  @IsString()
  experience?: string;
}

export class CreateJobDto {
  @ApiProperty({ description: '岗位名称', example: '普工' })
  @IsString()
  @IsNotEmpty({ message: '岗位名称不能为空' })
  @MaxLength(100)
  title: string;

  @ApiProperty({ description: '企业ID' })
  @IsString()
  @IsNotEmpty({ message: '企业ID不能为空' })
  companyId: string;

  @ApiProperty({ description: '工种', example: '普工' })
  @IsString()
  @IsNotEmpty({ message: '工种不能为空' })
  @MaxLength(50)
  jobType: string;

  @ApiProperty({ description: '最低薪资', example: 5000 })
  @IsInt()
  @Min(0)
  salaryMin: number;

  @ApiProperty({ description: '最高薪资', example: 8000 })
  @IsInt()
  @Min(0)
  salaryMax: number;

  @ApiProperty({ description: '招聘人数', example: 10 })
  @IsInt()
  @Min(1)
  headcount: number;

  @ApiPropertyOptional({ description: '岗位要求', type: JobRequirementsDto })
  @IsOptional()
  @ValidateNested()
  @Type(() => JobRequirementsDto)
  requirements?: JobRequirementsDto;

  @ApiPropertyOptional({
    description: '福利标签',
    example: ['五险一金', '包吃住'],
    type: [String],
  })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  benefits?: string[];

  @ApiPropertyOptional({ description: '岗位描述' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({ description: '工作地址', example: '深圳市宝安区' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  workAddress?: string;

  @ApiPropertyOptional({
    description: '工作环境照片',
    type: [String],
  })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  photos?: string[];
}
