import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put, UseGuards } from '@nestjs/common';
import { Roles } from 'src/auth/roles.decorators';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { UserRole } from '../usuarios/usuario.entity';
import { CreateDetallePedidoDto, UpdateDetallePedidoDto } from './detalles-pedido.dto';
import { DetallesPedidoService } from './detalles-pedido.service';
import { DetallePedido } from './detallesPedidos.entity';

@Controller('detalles-pedido')
@UseGuards(JwtAuthGuard, RolesGuard)
export class DetallesPedidoController {
    constructor(private readonly detallesService: DetallesPedidoService) {}

    @Get('pedido/:pedidoId')
    @Roles(UserRole.ADMINISTRADOR, UserRole.EMPLEADO)
    async findByPedidoId(@Param('pedidoId', ParseIntPipe) pedidoId: number): Promise<DetallePedido[]> {
        return this.detallesService.findByPedidoId(pedidoId);
    }

    @Get(':id')
    @Roles(UserRole.ADMINISTRADOR, UserRole.EMPLEADO)
    async findById(@Param('id', ParseIntPipe) id: number): Promise<DetallePedido> {
        return this.detallesService.findById(id);
    }

    @Post()
    @Roles(UserRole.ADMINISTRADOR) // Only admins can create order details
    async create(@Body() createDetalleDto: CreateDetallePedidoDto): Promise<DetallePedido> {
        return this.detallesService.create(createDetalleDto);
    }

    @Put(':id')
    @Roles(UserRole.ADMINISTRADOR, UserRole.EMPLEADO) // Both can update order details
    async update(
        @Param('id', ParseIntPipe) id: number,
        @Body() updateDetalleDto: UpdateDetallePedidoDto,
    ): Promise<DetallePedido> {
        return this.detallesService.update(id, updateDetalleDto);
    }

    @Delete(':id')
    @Roles(UserRole.ADMINISTRADOR) // Only admins can delete order details
    async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
        return this.detallesService.delete(id);
    }
}