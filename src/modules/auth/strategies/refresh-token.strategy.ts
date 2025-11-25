// refresh-token.strategy.ts

import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { BadRequestException, Injectable } from '@nestjs/common';
import { AuthService } from '../services';
import { StrategyToken } from '@common/guards/strategy.enum';
import { ForbiddenException } from 'src/errors';
import { IPayloadUserJwt, IRequestWithUser } from '@common/interfaces';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class RefreshTokenStrategy extends PassportStrategy(
  Strategy,
  StrategyToken.JWT_REFRESH,
) {
  constructor(
    private readonly authService: AuthService,
    private readonly configService: ConfigService,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: configService.get<string>('secrets.JWT_REFRESH_PRIVATE_KEY'),
      passReqToCallback: true,
    });
  }

  async validate(req: IRequestWithUser, { id }: IPayloadUserJwt) {
    const refreshToken = req.get('Authorization').replace('Bearer', '').trim();
    if (!refreshToken) {
      throw new BadRequestException('Invalid refresh token');
    }
    const user = await this.authService.validateRefreshToken(id, refreshToken);
    if (!user) {
      throw new BadRequestException('Token expired');
    }
    if (!user.isActive) throw new ForbiddenException('User is not activated.');
    return user;
  }
}
