import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateDevolucionDto, UpdateDevolucionDto } from './devoluciones.dto';
import { Devolucion } from './devoluciones.entity';

@Injectable()
export class DevolucionesService {
    constructor(
        @InjectRepository(Devolucion)
        private devolucionRepository: Repository<Devolucion>,
    ) {}

    async findAll(): Promise<Devolucion[]> {
        return this.devolucionRepository.find({
        relations: ['pedido', 'producto'],
        });
    }

    async findById(id: number): Promise<Devolucion> {
        const devolucion = await this.devolucionRepository.findOne({
        where: { devolucionId: id },
        relations: ['pedido', 'producto'],
        });
        if (!devolucion) {
        throw new NotFoundException(`Devolución con ID ${id} no encontrado`);
        }
        return devolucion;
    }

    async create(createDevolucionDto: CreateDevolucionDto): Promise<Devolucion> {
        const devolucion = this.devolucionRepository.create(createDevolucionDto);
        return this.devolucionRepository.save(devolucion);
    }

    async update(id: number, updateDevolucionDto: UpdateDevolucionDto): Promise<Devolucion> {
        const devolucion = await this.findById(id);
        Object.assign(devolucion, updateDevolucionDto);
        return this.devolucionRepository.save(devolucion);
    }

    async delete(id: number): Promise<void> {
        const result = await this.devolucionRepository.delete(id);
        if (result.affected === 0) {
        throw new NotFoundException(`Devolución con ID ${id} no encontrado`);
        }
    }
}