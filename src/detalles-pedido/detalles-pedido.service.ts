import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateDetallePedidoDto, UpdateDetallePedidoDto } from './detalles-pedido.dto';
import { DetallePedido } from './detallesPedidos.entity';

@Injectable()
export class DetallesPedidoService {
    constructor(
        @InjectRepository(DetallePedido)
        private detalleRepository: Repository<DetallePedido>,
    ) {}

    async findByPedidoId(pedidoId: number): Promise<DetallePedido[]> {
        return this.detalleRepository.find({
        where: { pedidoId },
        relations: ['producto'],
        });
    }

    async findById(id: number): Promise<DetallePedido> {
        const detalle = await this.detalleRepository.findOne({
        where: { detalleId: id },
        relations: ['producto', 'pedido'],
        });
        if (!detalle) {
        throw new NotFoundException(`Detalle de pedido con ID ${id} no encontrado`);
        }
        return detalle;
    }

    async create(createDetalleDto: CreateDetallePedidoDto): Promise<DetallePedido> {
        const detalle = this.detalleRepository.create(createDetalleDto);
        return this.detalleRepository.save(detalle);
    }

    async update(id: number, updateDetalleDto: UpdateDetallePedidoDto): Promise<DetallePedido> {
        const detalle = await this.findById(id);
        Object.assign(detalle, updateDetalleDto);
        return this.detalleRepository.save(detalle);
    }

    async delete(id: number): Promise<void> {
        const result = await this.detalleRepository.delete(id);
        if (result.affected === 0) {
        throw new NotFoundException(`Detalle de pedido con ID ${id} no encontrado`);
        }
    }
}