import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DetallePedido } from 'src/detalles-pedido/detallesPedidos.entity';
import { PedidosController } from './pedidos.controller';
import { Pedido } from './pedidos.entity';
import { PedidosService } from './pedidos.service';

@Module({
  imports: [TypeOrmModule.forFeature([Pedido, DetallePedido])],
  controllers: [PedidosController],
  providers: [PedidosService]
})
export class PedidosModule {}
