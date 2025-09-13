import { Pedido } from 'src/pedidos/pedidos.entity';
import { Producto } from 'src/productos/productos.entity';
import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

export enum DevolucionEstado {
    PENDIENTE = 'pendiente',
    APROBADA = 'aprobada',
    RECHAZADA = 'rechazada',
    COMPLETADA = 'completada'
}

@Entity('devoluciones')
export class Devolucion {
    @PrimaryGeneratedColumn({ name: 'devolucion_id' })
    devolucionId: number;

    @Column({ name: 'pedido_id', type: 'integer' })
    pedidoId: number;

    @ManyToOne(() => Pedido, (pedido) => pedido.devoluciones)
    @JoinColumn({ name: 'pedido_id' })
    pedido: Pedido;

    @Column({ name: 'producto_id', type: 'integer' })
    productoId: number;

    @ManyToOne(() => Producto, (producto) => producto.devoluciones)
    @JoinColumn({ name: 'producto_id' })
    producto: Producto;

    @Column({
        name: 'cantidad',
        type: 'integer',
        nullable: false
    })
    cantidad: number;

    @Column({
        name: 'motivo',
        type: 'text',
        nullable: false
    })
    motivo: string;

    @CreateDateColumn({
        name: 'fecha_devolucion',
        type: 'timestamp',
        default: () => 'CURRENT_TIMESTAMP'
    })
    fechaDevolucion: Date;

    @Column({
        name: 'estado',
        type: 'enum',
        enum: DevolucionEstado,
        default: DevolucionEstado.PENDIENTE
    })
    estado: DevolucionEstado;
}