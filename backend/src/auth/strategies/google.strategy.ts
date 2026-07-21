import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy, VerifyCallback } from 'passport-google-oauth20';
import { AuthService } from '../auth.service';

/**
 * Registers unconditionally so Nest can boot without credentials; hitting
 * /auth/google before GOOGLE_CLIENT_ID/SECRET are set will fail at Google,
 * not at startup.
 */
@Injectable()
export class GoogleStrategy extends PassportStrategy(Strategy, 'google') {
  constructor(
    config: ConfigService,
    private readonly authService: AuthService,
  ) {
    super({
      clientID: config.get<string>('oauth.google.clientId') || 'stub-client-id',
      clientSecret: config.get<string>('oauth.google.clientSecret') || 'stub-client-secret',
      callbackURL: '/api/auth/google/callback',
      scope: ['email', 'profile'],
    });
  }

  async validate(
    _accessToken: string,
    _refreshToken: string,
    profile: any,
    done: VerifyCallback,
  ) {
    const { id, displayName, emails, photos } = profile;
    try {
      const user = await this.authService.findOrCreateOAuthUser('google', {
        id,
        name: displayName,
        email: emails?.[0]?.value,
        avatar: photos?.[0]?.value,
      });
      done(null, user);
    } catch (error) {
      done(error as Error, false);
    }
  }
}
