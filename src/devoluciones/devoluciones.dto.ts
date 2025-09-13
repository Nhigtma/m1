import { IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { DevolucionEstado } from './devoluciones.entity';

export class CreateDevolucionDto {
    @IsNumber()
    @IsNotEmpty()
    pedidoId: number;

    @IsNumber()
    @IsNotEmpty()
    productoId: number;

    @IsNumber()
    @Min(1)
    cantidad: number;

    @IsString()
    @IsNotEmpty()
    motivo: string;

    @IsEnum(DevolucionEstado)
    @IsOptional()
    estado?: DevolucionEstado;
}

export class UpdateDevolucionDto {
    @IsEnum(DevolucionEstado)
    @IsOptional()
    estado?: DevolucionEstado;

    @IsString()
    @IsOptional()
    motivo?: string;
}