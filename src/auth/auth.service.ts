import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { Repository } from 'typeorm';
import { Usuario } from '../usuarios/usuario.entity';
import { LoginDto, RegisterDto } from './auth.dto';
import { JwtPayload } from './jwt-payload.interfaces';

@Injectable()
export class AuthService {
    constructor(
        @InjectRepository(Usuario)
        private usuarioRepository: Repository<Usuario>,
        private jwtService: JwtService,
    ) {}

    async validateUser(username: string, password: string): Promise<Usuario | null> {
        const user = await this.usuarioRepository.findOne({
        where: { username, activo: true },
        });

        if (user && await bcrypt.compare(password, user.passwordHash)) {
        return user;
        }
        return null;
    }

    async login(loginDto: LoginDto): Promise<{ accessToken: string }> {
        const user = await this.validateUser(loginDto.username, loginDto.password);
        
        if (!user) {
        throw new UnauthorizedException('Credenciales inválidas');
        }

        const payload: JwtPayload = {
        sub: user.usuarioId,
        username: user.username,
        rol: user.rol,
        };

        return {
        accessToken: this.jwtService.sign(payload),
        };
    }

    async register(registerDto: RegisterDto): Promise<Usuario> {
        // Check if username or email already exists
        const existingUser = await this.usuarioRepository.findOne({
        where: [
            { username: registerDto.username },
            { email: registerDto.email }
        ]
        });

        if (existingUser) {
        throw new ConflictException('Username o email ya existe');
        }

        // Hash password
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(registerDto.password, saltRounds);

        const user = this.usuarioRepository.create({
        username: registerDto.username,
        passwordHash: hashedPassword,
        email: registerDto.email,
        rol: registerDto.rol,
        });

        return this.usuarioRepository.save(user);
    }

    async validateToken(payload: JwtPayload): Promise<Usuario | null> {
        return this.usuarioRepository.findOne({
        where: { usuarioId: payload.sub, activo: true },
        });
    }
}