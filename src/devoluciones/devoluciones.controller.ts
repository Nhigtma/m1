import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put, UseGuards } from '@nestjs/common';
import { Roles } from 'src/auth/roles.decorators';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { UserRole } from '../usuarios/usuario.entity';
import { CreateDevolucionDto, UpdateDevolucionDto } from './devoluciones.dto';
import { Devolucion } from './devoluciones.entity';
import { DevolucionesService } from './devoluciones.service';

@Controller('devoluciones')
@UseGuards(JwtAuthGuard, RolesGuard)
export class DevolucionesController {
    constructor(private readonly devolucionesService: DevolucionesService) {}

    @Get()
    @Roles(UserRole.ADMINISTRADOR, UserRole.EMPLEADO)
    async findAll(): Promise<Devolucion[]> {
        return this.devolucionesService.findAll();
    }

    @Get(':id')
    @Roles(UserRole.ADMINISTRADOR, UserRole.EMPLEADO)
    async findById(@Param('id', ParseIntPipe) id: number): Promise<Devolucion> {
        return this.devolucionesService.findById(id);
    }

    @Post()
    @Roles(UserRole.ADMINISTRADOR) // Only admins can create returns
    async create(@Body() createDevolucionDto: CreateDevolucionDto): Promise<Devolucion> {
        return this.devolucionesService.create(createDevolucionDto);
    }

    @Put(':id')
    @Roles(UserRole.ADMINISTRADOR, UserRole.EMPLEADO) // Both can update returns
    async update(
        @Param('id', ParseIntPipe) id: number,
        @Body() updateDevolucionDto: UpdateDevolucionDto,
    ): Promise<Devolucion> {
        return this.devolucionesService.update(id, updateDevolucionDto);
    }

    @Delete(':id')
    @Roles(UserRole.ADMINISTRADOR) // Only admins can delete returns
    async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
        return this.devolucionesService.delete(id);
    }
}