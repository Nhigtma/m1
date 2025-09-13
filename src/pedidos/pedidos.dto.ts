import { IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { PedidoEstado } from './pedidos.entity';

export class CreatePedidoDto {
    @IsNumber()
    @IsNotEmpty()
    clienteId: number;

    @IsNumber()
    @Min(0)
    total: number;

    @IsString()
    @IsOptional()
    direccionEntrega?: string;

    @IsString()
    @IsOptional()
    metodoPago?: string;

    @IsEnum(PedidoEstado)
    @IsOptional()
    estado?: PedidoEstado;
}

export class UpdatePedidoDto {
    @IsEnum(PedidoEstado)
    @IsOptional()
    estado?: PedidoEstado;

    @IsString()
    @IsOptional()
    direccionEntrega?: string;

    @IsString()
    @IsOptional()
    metodoPago?: string;
}

export class CreateDetallePedidoDto {
    @IsNumber()
    @IsNotEmpty()
    productoId: number;

    @IsNumber()
    @Min(1)
    cantidad: number;

    @IsNumber()
    @Min(0)
    precioUnitario: number;
}