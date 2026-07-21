import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-github2';
import { AuthService } from '../auth.service';

@Injectable()
export class GithubStrategy extends PassportStrategy(Strategy, 'github') {
  constructor(
    config: ConfigService,
    private readonly authService: AuthService,
  ) {
    super({
      clientID: config.get<string>('oauth.github.clientId') || 'stub-client-id',
      clientSecret: config.get<string>('oauth.github.clientSecret') || 'stub-client-secret',
      callbackURL: '/api/auth/github/callback',
      scope: ['user:email'],
    });
  }

  async validate(_accessToken: string, _refreshToken: string, profile: any, done: any) {
    const { id, username, displayName, emails, photos } = profile;
    try {
      const user = await this.authService.findOrCreateOAuthUser('github', {
        id,
        name: displayName || username,
        email: emails?.[0]?.value,
        avatar: photos?.[0]?.value,
      });
      done(null, user);
    } catch (error) {
      done(error, false);
    }
  }
}
