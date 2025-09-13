import { Pedido } from "src/pedidos/pedidos.entity";
import { Usuario } from "src/usuarios/usuario.entity";
import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";


@Entity('clientes')
export class Cliente {
    @PrimaryGeneratedColumn({ name: 'cliente_id' })
    clienteId: number;

    @Column({ name: 'usuario_id', type: 'integer' })
    usuarioId: number;

    @ManyToOne(() => Usuario, (usuario) => usuario.clientes)
    @JoinColumn({ name: 'usuario_id' })
    usuario: Usuario;

    @Column({
        name: 'nombre',
        type: 'varchar',
        length: 100,
        nullable: false
    })
    nombre: string;

    @Column({
        name: 'apellido',
        type: 'varchar',
        length: 100,
        nullable: false
    })
    apellido: string;

    @Column({
        name: 'direccion',
        type: 'text',
        nullable: true
    })
    direccion: string;

    @Column({
        name: 'telefono',
        type: 'varchar',
        length: 20,
        nullable: true
    })
    telefono: string;

    @Column({
        name: 'email',
        type: 'varchar',
        length: 100,
        nullable: true
    })
    email: string;

    @CreateDateColumn({
        name: 'fecha_registro',
        type: 'timestamp',
        default: () => 'CURRENT_TIMESTAMP'
    })
    fechaRegistro: Date;

    @OneToMany(() => Pedido, (pedido) => pedido.cliente)
    pedidos: Pedido[];

}