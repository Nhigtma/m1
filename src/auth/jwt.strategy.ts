import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { AuthService } from './auth.service';
import { JwtPayload } from './jwt-payload.interfaces';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
    constructor(private authService: AuthService) {
        super({
        jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
        ignoreExpiration: false,
        secretOrKey: process.env.JWT_SECRET || 'secretKey',
        });
    }

    async validate(payload: JwtPayload) {
        const user = await this.authService.validateToken(payload);
        if (!user) {
        throw new UnauthorizedException('Token inválido o usuario no existe');
        }
        return {
        userId: payload.sub,
        username: payload.username,
        rol: payload.rol,
        };
    }
}