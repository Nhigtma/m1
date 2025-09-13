import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DetallePedido } from 'src/detalles-pedido/detallesPedidos.entity';
import { DataSource, Repository } from 'typeorm';
import { CreateDetallePedidoDto, CreatePedidoDto, UpdatePedidoDto } from './pedidos.dto';
import { Pedido } from './pedidos.entity';

@Injectable()
export class PedidosService {
    constructor(
        @InjectRepository(Pedido)
        private pedidoRepository: Repository<Pedido>,
        @InjectRepository(DetallePedido)
        private detalleRepository: Repository<DetallePedido>,
        private dataSource: DataSource,
    ) {}

    async findAll(): Promise<Pedido[]> {
        return this.pedidoRepository.find({
        relations: ['cliente', 'cliente.usuario', 'detalles', 'detalles.producto'],
        });
    }

    async findById(id: number): Promise<Pedido> {
        const pedido = await this.pedidoRepository.findOne({
        where: { pedidoId: id },
        relations: ['cliente', 'cliente.usuario', 'detalles', 'detalles.producto'],
        });
        if (!pedido) {
        throw new NotFoundException(`Pedido con ID ${id} no encontrado`);
        }
        return pedido;
    }

    async create(createPedidoDto: CreatePedidoDto): Promise<Pedido> {
        const queryRunner = this.dataSource.createQueryRunner();
        await queryRunner.connect();
        await queryRunner.startTransaction();

        try {
        const pedido = this.pedidoRepository.create(createPedidoDto);
        const savedPedido = await queryRunner.manager.save(pedido);
        await queryRunner.commitTransaction();
        return savedPedido;
        } catch (error) {
        await queryRunner.rollbackTransaction();
        throw error;
        } finally {
        await queryRunner.release();
        }
    }

    async addDetalle(pedidoId: number, detalleDto: CreateDetallePedidoDto): Promise<DetallePedido> {
        const pedido = await this.findById(pedidoId);
        const detalle = this.detalleRepository.create({
        ...detalleDto,
        pedidoId: pedido.pedidoId,
        });
        return this.detalleRepository.save(detalle);
    }

    async update(id: number, updatePedidoDto: UpdatePedidoDto): Promise<Pedido> {
        const pedido = await this.findById(id);
        Object.assign(pedido, updatePedidoDto);
        return this.pedidoRepository.save(pedido);
    }

    async delete(id: number): Promise<void> {
        const result = await this.pedidoRepository.delete(id);
        if (result.affected === 0) {
        throw new NotFoundException(`Pedido con ID ${id} no encontrado`);
        }
    }
}