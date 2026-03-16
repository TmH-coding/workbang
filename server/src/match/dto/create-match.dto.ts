import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty } from 'class-validator';

export class CreateMatchDto {
  @ApiProperty({ description: '岗位ID' })
  @IsString()
  @IsNotEmpty({ message: '岗位ID不能为空' })
  jobId: string;
}
