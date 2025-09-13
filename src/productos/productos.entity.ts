import { DetallePedido } from 'src/detalles-pedido/detallesPedidos.entity';
import { Devolucion } from 'src/devoluciones/devoluciones.entity';
import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

@Entity('productos')
export class Producto {
    @PrimaryGeneratedColumn({ name: 'producto_id' })
    productoId: number;

    @Column({
        name: 'nombre',
        type: 'varchar',
        length: 200,
        nullable: false
    })
    nombre: string;

    @Column({
        name: 'descripcion',
        type: 'text',
        nullable: true
    })
    descripcion: string;

    @Column({
        name: 'precio',
        type: 'decimal',
        precision: 10,
        scale: 2,
        nullable: false
    })
    precio: number;

    @Column({
        name: 'stock',
        type: 'integer',
        default: 0
    })
    stock: number;

    @Column({
        name: 'categoria',
        type: 'varchar',
        length: 50,
        nullable: true
    })
    categoria: string;

    @Column({
        name: 'activo',
        type: 'boolean',
        default: true
    })
    activo: boolean;

    @CreateDateColumn({
        name: 'fecha_creacion',
        type: 'timestamp',
        default: () => 'CURRENT_TIMESTAMP'
    })
    fechaCreacion: Date;

    @OneToMany(() => DetallePedido, (detalle) => detalle.producto)
    detallesPedido: DetallePedido[];

    @OneToMany(() => Devolucion, (devolucion) => devolucion.producto)
    devoluciones: Devolucion[];
}