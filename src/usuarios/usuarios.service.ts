import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { Repository } from 'typeorm';
import { Usuario } from './usuario.entity';
import { CreateUsuarioDto } from './usuarios.dto';

@Injectable()
export class UsuariosService {
    constructor(
        @InjectRepository(Usuario)
        private usuarioRepository: Repository<Usuario>
    ) {}

    async findAll (): Promise<Usuario[]> {
        return await this.usuarioRepository.find({
            where: {activo: true},
            order: {fechaCreacion: 'DESC'}
        });
    }

    async createUsuario (createUsuarioDto: CreateUsuarioDto): Promise<Usuario> {
        try {
            console.log(createUsuarioDto)
            const { password, ...rest } = createUsuarioDto;
            const saltRounds = 12;
            const hashedPassword = await bcrypt.hash(createUsuarioDto.password, saltRounds);
            console.log(hashedPassword)
            const usuario = this.usuarioRepository.create({
                ...rest,
                passwordHash: hashedPassword,
                });
            return await this.usuarioRepository.save(usuario);
        } catch (error) {
            throw new InternalServerErrorException('Failed to create user')
        }
    }
}
