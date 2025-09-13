import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateClienteDto, UpdateClienteDto } from './clientes.dto';
import { Cliente } from './clientes.entity';

@Injectable()
export class ClientesService {
    constructor(
        @InjectRepository(Cliente)
        private clienteRepository: Repository<Cliente>,
    ) {}

    async findAll(): Promise<Cliente[]> {
        return this.clienteRepository.find({ relations: ['usuario'] });
    }

    async findById(id: number): Promise<Cliente> {
        const cliente = await this.clienteRepository.findOne({
        where: { clienteId: id },
        relations: ['usuario', 'pedidos'],
        });
        if (!cliente) {
        throw new NotFoundException(`Cliente con ID ${id} no encontrado`);
        }
        return cliente;
    }

    async create(createClienteDto: CreateClienteDto): Promise<Cliente> {
        const cliente = this.clienteRepository.create(createClienteDto);
        return this.clienteRepository.save(cliente);
    }

    async update(id: number, updateClienteDto: UpdateClienteDto): Promise<Cliente> {
        const cliente = await this.findById(id);
        Object.assign(cliente, updateClienteDto);
        return this.clienteRepository.save(cliente);
    }

    async delete(id: number): Promise<void> {
        const result = await this.clienteRepository.delete(id);
        if (result.affected === 0) {
        throw new NotFoundException(`Cliente con ID ${id} no encontrado`);
        }
    }
}