import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsEnum, Matches, Length } from 'class-validator';

export enum LoginRole {
  WORKER = 'worker',
  AGENT = 'agent',
}

export class LoginDto {
  @ApiProperty({ description: '手机号', example: '13812345678' })
  @IsString()
  @IsNotEmpty({ message: '手机号不能为空' })
  @Matches(/^1[3-9]\d{9}$/, { message: '手机号格式不正确' })
  phone: string;

  @ApiProperty({ description: '验证码', example: '123456' })
  @IsString()
  @IsNotEmpty({ message: '验证码不能为空' })
  @Length(6, 6, { message: '验证码为6位数字' })
  code: string;

  @ApiProperty({ description: '角色', enum: LoginRole, example: 'worker' })
  @IsEnum(LoginRole, { message: '角色必须是 worker 或 agent' })
  role: LoginRole;
}
