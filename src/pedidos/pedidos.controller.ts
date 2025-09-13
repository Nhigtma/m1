import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put, UseGuards } from '@nestjs/common';
import { Roles } from 'src/auth/roles.decorators';
import { DetallePedido } from 'src/detalles-pedido/detallesPedidos.entity';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { UserRole } from '../usuarios/usuario.entity';
import { CreateDetallePedidoDto, CreatePedidoDto, UpdatePedidoDto } from './pedidos.dto';
import { Pedido } from './pedidos.entity';
import { PedidosService } from './pedidos.service';

@Controller('pedidos')
@UseGuards(JwtAuthGuard, RolesGuard)
export class PedidosController {
    constructor(private readonly pedidosService: PedidosService) {}

    @Get()
    @Roles(UserRole.ADMINISTRADOR, UserRole.EMPLEADO)
    async findAll(): Promise<Pedido[]> {
        return this.pedidosService.findAll();
    }

    @Get(':id')
    @Roles(UserRole.ADMINISTRADOR, UserRole.EMPLEADO)
    async findById(@Param('id', ParseIntPipe) id: number): Promise<Pedido> {
        return this.pedidosService.findById(id);
    }

    @Post()
    @Roles(UserRole.ADMINISTRADOR) // Only admins can create orders
    async create(@Body() createPedidoDto: CreatePedidoDto): Promise<Pedido> {
        return this.pedidosService.create(createPedidoDto);
    }

    @Post(':id/detalles')
    @Roles(UserRole.ADMINISTRADOR) // Only admins can add order details
    async addDetalle(
        @Param('id', ParseIntPipe) pedidoId: number,
        @Body() detalleDto: CreateDetallePedidoDto,
    ): Promise<DetallePedido> {
        return this.pedidosService.addDetalle(pedidoId, detalleDto);
    }

    @Put(':id')
    @Roles(UserRole.ADMINISTRADOR, UserRole.EMPLEADO) // Both can update orders
    async update(
        @Param('id', ParseIntPipe) id: number,
        @Body() updatePedidoDto: UpdatePedidoDto,
    ): Promise<Pedido> {
        return this.pedidosService.update(id, updatePedidoDto);
    }

    @Delete(':id')
    @Roles(UserRole.ADMINISTRADOR) // Only admins can delete orders
    async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
        return this.pedidosService.delete(id);
    }
}