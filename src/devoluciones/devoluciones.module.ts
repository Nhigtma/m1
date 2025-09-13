import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Pedido } from 'src/pedidos/pedidos.entity';
import { Producto } from 'src/productos/productos.entity';
import { DevolucionesController } from './devoluciones.controller';
import { Devolucion } from './devoluciones.entity';
import { DevolucionesService } from './devoluciones.service';

@Module({
  imports: [TypeOrmModule.forFeature([Devolucion, Producto, Pedido])],
  controllers: [DevolucionesController],
  providers: [DevolucionesService]
})
export class DevolucionesModule {}
