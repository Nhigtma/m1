import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { UserRole, Usuario } from '../usuarios/usuario.entity';
import { LoginDto, RegisterDto } from './auth.dto';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from './jwt-auth.guard';
import { Roles } from './roles.decorators';
import { RolesGuard } from './roles.guard';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) {}

    @Post('login')
    async login(@Body() loginDto: LoginDto): Promise<{ accessToken: string }> {
        return this.authService.login(loginDto);
    }

    @Post('register')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(UserRole.ADMINISTRADOR) // Only admins can register new users
    async register(@Body() registerDto: RegisterDto): Promise<Usuario> {
        return this.authService.register(registerDto);
    }
}