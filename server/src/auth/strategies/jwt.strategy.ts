import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

export interface JwtPayload {
  sub: string;       // user id
  phone: string;
  role: string;      // worker | agent | admin
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET || 'workbang_jwt_secret',
    });
  }

  async validate(payload: JwtPayload) {
    return {
      id: payload.sub,
      phone: payload.phone,
      role: payload.role,
    };
  }
}
