// src/usuarios/dto/create-usuario.dto.ts
import { IsBoolean, IsEmail, IsEnum, IsOptional, IsString, Matches, MaxLength, MinLength } from '@nestjs/class-validator';
import { UserRole } from './usuario.entity';

export class CreateUsuarioDto {
    @IsString()
    @MinLength(3, { message: 'Username must be at least 3 characters long' })
    @MaxLength(50, { message: 'Username cannot be longer than 50 characters' })
    @Matches(/^[a-zA-Z0-9_]+$/, {
        message: 'Username can only contain letters, numbers, and underscores'
    })
    username: string;

    @IsString()
    @MinLength(8, { message: 'Password must be at least 8 characters long' })
    @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/, {
        message: 'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character',
    })
    password: string;

    @IsEmail({}, { message: 'Please provide a valid email address' })
    @MaxLength(100, { message: 'Email cannot be longer than 100 characters' })
    email: string;

    @IsEnum(UserRole, { 
        message: `Role must be one of: ${Object.values(UserRole).join(', ')}` 
    })
    rol: UserRole;

    @IsBoolean()
    @IsOptional()
    activo?: boolean = true;
}