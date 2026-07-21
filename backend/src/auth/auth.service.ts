import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';
import { RegisterDto } from './dto/register.dto';
import { TokenStoreService } from './token-store.service';

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    private readonly config: ConfigService,
    private readonly tokenStore: TokenStoreService,
  ) {}

  async register(dto: RegisterDto) {
    const existing = await this.prisma.user.findUnique({ where: { email: dto.email } });
    if (existing) throw new ConflictException('Email already registered');

    const passwordHash = await bcrypt.hash(dto.password, 10);
    const user = await this.prisma.user.create({
      data: { name: dto.name, email: dto.email, passwordHash },
    });
    return this.issueTokens(user.id, user.email, user.role);
  }

  async validateUser(email: string, password: string) {
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (!user?.passwordHash) return null;
    const matches = await bcrypt.compare(password, user.passwordHash);
    if (!matches) return null;
    return user;
  }

  async login(user: { id: string; email: string; role: string }) {
    return this.issueTokens(user.id, user.email, user.role);
  }

  async findOrCreateOAuthUser(
    provider: 'google' | 'github',
    profile: { id: string; name: string; email?: string; avatar?: string },
  ) {
    const idField = provider === 'google' ? 'googleId' : 'githubId';

    const existing = await this.prisma.user.findFirst({
      where: { OR: [{ [idField]: profile.id }, ...(profile.email ? [{ email: profile.email }] : [])] },
    });

    if (existing) {
      if (!existing[idField]) {
        return this.prisma.user.update({ where: { id: existing.id }, data: { [idField]: profile.id } });
      }
      return existing;
    }

    if (!profile.email) {
      throw new UnauthorizedException(`${provider} account has no email on file`);
    }

    return this.prisma.user.create({
      data: {
        name: profile.name,
        email: profile.email,
        avatar: profile.avatar,
        [idField]: profile.id,
      },
    });
  }

  async refresh(userId: string, email: string, role: string, refreshToken: string) {
    const valid = await this.tokenStore.validate(userId, refreshToken);
    if (!valid) throw new UnauthorizedException('Refresh token revoked or expired');
    return this.issueTokens(userId, email, role);
  }

  async logout(userId: string) {
    await this.tokenStore.revoke(userId);
  }

  private async issueTokens(userId: string, email: string, role: string): Promise<AuthTokens> {
    const payload = { sub: userId, email, role };

    const accessToken = this.jwtService.sign(payload, {
      secret: this.config.get<string>('jwt.accessSecret'),
      expiresIn: this.config.get<string>('jwt.accessExpiresIn'),
    });
    const refreshToken = this.jwtService.sign(payload, {
      secret: this.config.get<string>('jwt.refreshSecret'),
      expiresIn: this.config.get<string>('jwt.refreshExpiresIn'),
    });

    await this.tokenStore.store(userId, refreshToken);
    return { accessToken, refreshToken };
  }
}
