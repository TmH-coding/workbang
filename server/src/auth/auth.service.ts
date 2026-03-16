import {
  Injectable,
  BadRequestException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Worker } from '../worker/entities/worker.entity';
import { Agent } from '../agent/entities/agent.entity';
import { LoginDto, LoginRole } from './dto/login.dto';
import { JwtPayload } from './strategies/jwt.strategy';
import Redis from 'ioredis';

@Injectable()
export class AuthService {
  private redis: Redis;

  constructor(
    @InjectRepository(Worker)
    private workerRepo: Repository<Worker>,
    @InjectRepository(Agent)
    private agentRepo: Repository<Agent>,
    private jwtService: JwtService,
  ) {
    this.redis = new Redis({
      host: process.env.REDIS_HOST || 'localhost',
      port: parseInt(process.env.REDIS_PORT, 10) || 6379,
      password: process.env.REDIS_PASSWORD || undefined,
    });
  }

  // Send SMS verification code
  async sendCode(phone: string) {
    // Rate limit: 1 code per 60 seconds
    const lockKey = `sms:lock:${phone}`;
    const locked = await this.redis.get(lockKey);
    if (locked) {
      throw new BadRequestException('验证码发送过于频繁，请60秒后重试');
    }

    // Generate 6-digit code
    const code = Math.floor(100000 + Math.random() * 900000).toString();

    // Store in Redis, expire in 5 minutes
    await this.redis.set(`sms:code:${phone}`, code, 'EX', 300);
    await this.redis.set(lockKey, '1', 'EX', 60);

    // TODO: Call Aliyun SMS API to send code
    // In development, log the code
    if (process.env.NODE_ENV !== 'production') {
      console.log(`[SMS] Phone: ${phone}, Code: ${code}`);
    }

    return { expireIn: 300 };
  }

  // Phone + code login (auto register)
  async login(dto: LoginDto) {
    // Verify code
    const storedCode = await this.redis.get(`sms:code:${dto.phone}`);
    if (!storedCode || storedCode !== dto.code) {
      throw new BadRequestException('验证码错误或已过期');
    }

    // Clear used code
    await this.redis.del(`sms:code:${dto.phone}`);

    let userId: string;
    let isNew = false;

    if (dto.role === LoginRole.WORKER) {
      let worker = await this.workerRepo.findOne({
        where: { phone: dto.phone },
      });
      if (!worker) {
        worker = this.workerRepo.create({ phone: dto.phone });
        worker = await this.workerRepo.save(worker);
        isNew = true;
      }
      userId = worker.id;
    } else {
      let agent = await this.agentRepo.findOne({
        where: { phone: dto.phone },
      });
      if (!agent) {
        agent = this.agentRepo.create({ phone: dto.phone, name: '' });
        agent = await this.agentRepo.save(agent);
        isNew = true;
      }
      userId = agent.id;
    }

    // Generate tokens
    const payload: JwtPayload = {
      sub: userId,
      phone: dto.phone,
      role: dto.role,
    };

    const accessToken = this.jwtService.sign(payload);
    const refreshToken = this.jwtService.sign(payload, {
      secret: process.env.JWT_REFRESH_SECRET || 'workbang_refresh_secret',
      expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
    });

    // Store refresh token in Redis
    await this.redis.set(
      `refresh:${userId}`,
      refreshToken,
      'EX',
      7 * 24 * 3600,
    );

    return {
      accessToken,
      refreshToken,
      expiresIn: 7200,
      user: {
        id: userId,
        phone: dto.phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2'),
        role: dto.role,
        isNew,
      },
    };
  }

  // Refresh access token
  async refresh(refreshToken: string) {
    try {
      const payload = this.jwtService.verify(refreshToken, {
        secret: process.env.JWT_REFRESH_SECRET || 'workbang_refresh_secret',
      });

      // Check if refresh token is still valid in Redis
      const storedToken = await this.redis.get(`refresh:${payload.sub}`);
      if (!storedToken || storedToken !== refreshToken) {
        throw new UnauthorizedException('Refresh token 已失效');
      }

      // Issue new access token
      const newPayload: JwtPayload = {
        sub: payload.sub,
        phone: payload.phone,
        role: payload.role,
      };

      const accessToken = this.jwtService.sign(newPayload);

      return { accessToken, expiresIn: 7200 };
    } catch {
      throw new UnauthorizedException('Refresh token 无效或已过期');
    }
  }

  // Logout
  async logout(userId: string) {
    await this.redis.del(`refresh:${userId}`);
    return { message: '已退出登录' };
  }
}
