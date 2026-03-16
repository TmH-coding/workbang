import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty } from 'class-validator';

export class WxLoginDto {
  @ApiProperty({ description: '微信 login code' })
  @IsString()
  @IsNotEmpty({ message: 'code 不能为空' })
  code: string;
}
