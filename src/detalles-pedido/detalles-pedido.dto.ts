import { IsNotEmpty, IsNumber, IsOptional, Min } from 'class-validator';

export class CreateDetallePedidoDto {
    @IsNumber()
    @IsNotEmpty()
    pedidoId: number;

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

export class UpdateDetallePedidoDto {
    @IsNumber()
    @Min(1)
    @IsOptional()
    cantidad?: number;

    @IsNumber()
    @Min(0)
    @IsOptional()
    precioUnitario?: number;
}