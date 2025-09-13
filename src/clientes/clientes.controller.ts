import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put, UseGuards } from '@nestjs/common';
import { Roles } from 'src/auth/roles.decorators';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { UserRole } from '../usuarios/usuario.entity';
import { CreateClienteDto, UpdateClienteDto } from './clientes.dto';
import { Cliente } from './clientes.entity';
import { ClientesService } from './clientes.service';

@Controller('clientes')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ClientesController {
    constructor(private readonly clientesService: ClientesService) {}

    @Get()
    @Roles(UserRole.ADMINISTRADOR, UserRole.EMPLEADO)
    async findAll(): Promise<Cliente[]> {
        return this.clientesService.findAll();
    }

    @Get(':id')
    @Roles(UserRole.ADMINISTRADOR, UserRole.EMPLEADO)
    async findById(@Param('id', ParseIntPipe) id: number): Promise<Cliente> {
        return this.clientesService.findById(id);
    }

    @Post()
    @Roles(UserRole.ADMINISTRADOR) // Only admins can create clients
    async create(@Body() createClienteDto: CreateClienteDto): Promise<Cliente> {
        return this.clientesService.create(createClienteDto);
    }

    @Put(':id')
    @Roles(UserRole.ADMINISTRADOR, UserRole.EMPLEADO) // Both can update clients
    async update(
        @Param('id', ParseIntPipe) id: number,
        @Body() updateClienteDto: UpdateClienteDto,
    ): Promise<Cliente> {
        return this.clientesService.update(id, updateClienteDto);
    }

    @Delete(':id')
    @Roles(UserRole.ADMINISTRADOR) // Only admins can delete clients
    async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
        return this.clientesService.delete(id);
    }
}