import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-github2';

@Injectable()
export class GithubStrategy extends PassportStrategy(Strategy, 'github') {
  constructor(config: ConfigService) {
    super({
      clientID: config.get<string>('oauth.github.clientId') || 'stub-client-id',
      clientSecret: config.get<string>('oauth.github.clientSecret') || 'stub-client-secret',
      callbackURL: '/api/auth/github/callback',
      scope: ['user:email'],
    });
  }

  async validate(_accessToken: string, _refreshToken: string, profile: any, done: any) {
    const { id, username, displayName, emails, photos } = profile;
    done(null, {
      githubId: id,
      name: displayName || username,
      email: emails?.[0]?.value,
      avatar: photos?.[0]?.value,
    });
  }
}
