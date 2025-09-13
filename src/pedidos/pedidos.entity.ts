import { Cliente } from 'src/clientes/clientes.entity';
import { DetallePedido } from 'src/detalles-pedido/detallesPedidos.entity';
import { Devolucion } from 'src/devoluciones/devoluciones.entity';
import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

export enum PedidoEstado {
  PENDIENTE = 'pendiente',
  PROCESANDO = 'procesando',
  COMPLETADO = 'completado',
  CANCELADO = 'cancelado'
}

@Entity('pedidos')
export class Pedido {
    @PrimaryGeneratedColumn({ name: 'pedido_id' })
    pedidoId: number;

    @Column({ name: 'cliente_id', type: 'integer' })
    clienteId: number;

    @ManyToOne(() => Cliente, (cliente) => cliente.pedidos)
    @JoinColumn({ name: 'cliente_id' })
    cliente: Cliente;

    @CreateDateColumn({
        name: 'fecha_pedido',
        type: 'timestamp',
        default: () => 'CURRENT_TIMESTAMP'
    })
    fechaPedido: Date;

    @Column({
        name: 'estado',
        type: 'enum',
        enum: PedidoEstado,
        default: PedidoEstado.PENDIENTE
    })
    estado: PedidoEstado;

    @Column({
        name: 'total',
        type: 'decimal',
        precision: 10,
        scale: 2,
        nullable: false
    })
    total: number;

    @Column({
        name: 'direccion_entrega',
        type: 'text',
        nullable: true
    })
    direccionEntrega: string;

    @Column({
        name: 'metodo_pago',
        type: 'varchar',
        length: 50,
        nullable: true
    })
    metodoPago: string;

    @OneToMany(() => DetallePedido, (detalle) => detalle.pedido)
    detalles: DetallePedido[];

    @OneToMany(() => Devolucion, (devolucion) => devolucion.pedido)
    devoluciones: Devolucion[];
}