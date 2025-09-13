import { IsEmail, IsNotEmpty, IsNumber, IsOptional, IsString, Length } from 'class-validator';

export class CreateClienteDto {
    @IsNumber()
    @IsNotEmpty()
    usuarioId: number;

    @IsString()
    @IsNotEmpty()
    @Length(1, 100)
    nombre: string;

    @IsString()
    @IsNotEmpty()
    @Length(1, 100)
    apellido: string;

    @IsString()
    @IsOptional()
    direccion?: string;

    @IsString()
    @IsOptional()
    @Length(0, 20)
    telefono?: string;

    @IsEmail()
    @IsOptional()
    email?: string;
}

export class UpdateClienteDto {
    @IsString()
    @IsOptional()
    @Length(1, 100)
    nombre?: string;

    @IsString()
    @IsOptional()
    @Length(1, 100)
    apellido?: string;

    @IsString()
    @IsOptional()
    direccion?: string;

    @IsString()
    @IsOptional()
    @Length(0, 20)
    telefono?: string;

    @IsEmail()
    @IsOptional()
    email?: string;
}