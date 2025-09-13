import { Cliente } from 'src/clientes/clientes.entity';
import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

export enum UserRole {
    ADMINISTRADOR = 2,
    EMPLEADO = 1
}

@Entity('usuarios')
export class Usuario {
    @PrimaryGeneratedColumn({ name: 'usuario_id' })
    usuarioId: number;

    @Column({ name: 'username', type: 'varchar', length: 50, unique: true, nullable: false })
    username: string;

    @Column({ name: 'password_hash', type: 'varchar', length: 255, nullable: false })
    passwordHash: string;

    @Column({ name: 'email', type: 'varchar', length: 100, unique: true, nullable: false })
    email: string;

    @Column({ name: 'rol', type: 'integer', nullable: false })
    rol: UserRole;

    @CreateDateColumn({ name: 'fecha_creacion', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    fechaCreacion: Date;

    @Column({ name: 'activo', type: 'boolean', default: true })
    activo: boolean;

    @OneToMany(() => Cliente, (cliente) => cliente.usuario)
    clientes: Cliente[];
}