import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put, UseGuards } from '@nestjs/common';
import { Roles } from 'src/auth/roles.decorators';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { UserRole } from '../usuarios/usuario.entity';
import { CreateProductoDto, UpdateProductoDto } from './productos.dto';
import { Producto } from './productos.entity';
import { ProductosService } from './productos.service';

@Controller('productos')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ProductosController {
    constructor(private readonly productosService: ProductosService) {}

    @Get()
    @Roles(UserRole.ADMINISTRADOR, UserRole.EMPLEADO)
    async findAll(): Promise<Producto[]> {
        return this.productosService.findAll();
    }

    @Get(':id')
    @Roles(UserRole.ADMINISTRADOR, UserRole.EMPLEADO)
    async findById(@Param('id', ParseIntPipe) id: number): Promise<Producto> {
        return this.productosService.findById(id);
    }

    @Post()
    @Roles(UserRole.ADMINISTRADOR) // Only admins can create products
    async create(@Body() createProductoDto: CreateProductoDto): Promise<Producto> {
        return this.productosService.create(createProductoDto);
    }

    @Put(':id')
    @Roles(UserRole.ADMINISTRADOR, UserRole.EMPLEADO) // Both can update products
    async update(
        @Param('id', ParseIntPipe) id: number,
        @Body() updateProductoDto: UpdateProductoDto,
    ): Promise<Producto> {
        return this.productosService.update(id, updateProductoDto);
    }

    @Delete(':id')
    @Roles(UserRole.ADMINISTRADOR) // Only admins can delete products
    async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
        return this.productosService.delete(id);
    }
}