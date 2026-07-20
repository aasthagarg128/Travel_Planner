import { Inject, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type Redis from 'ioredis';
import { REDIS_CLIENT } from '../common/redis/redis.constants';

const REFRESH_KEY_PREFIX = 'voyai:refresh:';

/**
 * Refresh tokens are stored one-per-user (single active session per device
 * class). Rotated on every refresh so a stolen token can only be replayed once.
 */
@Injectable()
export class TokenStoreService {
  constructor(
    @Inject(REDIS_CLIENT) private readonly redis: Redis,
    private readonly config: ConfigService,
  ) {}

  private ttlSeconds(): number {
    const expiresIn = this.config.get<string>('jwt.refreshExpiresIn') ?? '30d';
    const match = /^(\d+)([smhd])$/.exec(expiresIn);
    if (!match) return 30 * 24 * 60 * 60;
    const value = parseInt(match[1], 10);
    const unit = match[2];
    const multipliers: Record<string, number> = { s: 1, m: 60, h: 3600, d: 86400 };
    return value * multipliers[unit];
  }

  async store(userId: string, refreshToken: string): Promise<void> {
    await this.redis.set(`${REFRESH_KEY_PREFIX}${userId}`, refreshToken, 'EX', this.ttlSeconds());
  }

  async validate(userId: string, refreshToken: string): Promise<boolean> {
    const stored = await this.redis.get(`${REFRESH_KEY_PREFIX}${userId}`);
    return stored === refreshToken;
  }

  async revoke(userId: string): Promise<void> {
    await this.redis.del(`${REFRESH_KEY_PREFIX}${userId}`);
  }
}
