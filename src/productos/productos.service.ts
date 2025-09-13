import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateProductoDto, UpdateProductoDto } from './productos.dto';
import { Producto } from './productos.entity';

@Injectable()
export class ProductosService {
    constructor(
        @InjectRepository(Producto)
        private productoRepository: Repository<Producto>,
    ) {}

    async findAll(): Promise<Producto[]> {
        return this.productoRepository.find();
    }

    async findById(id: number): Promise<Producto> {
        const producto = await this.productoRepository.findOne({
        where: { productoId: id },
        });
        if (!producto) {
        throw new NotFoundException(`Producto con ID ${id} no encontrado`);
        }
        return producto;
    }

    async create(createProductoDto: CreateProductoDto): Promise<Producto> {
        const producto = this.productoRepository.create(createProductoDto);
        return this.productoRepository.save(producto);
    }

    async update(id: number, updateProductoDto: UpdateProductoDto): Promise<Producto> {
        const producto = await this.findById(id);
        Object.assign(producto, updateProductoDto);
        return this.productoRepository.save(producto);
    }

    async delete(id: number): Promise<void> {
        const result = await this.productoRepository.delete(id);
        if (result.affected === 0) {
        throw new NotFoundException(`Producto con ID ${id} no encontrado`);
        }
    }
}