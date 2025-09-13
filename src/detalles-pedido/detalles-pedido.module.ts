import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DetallesPedidoController } from './detalles-pedido.controller';
import { DetallesPedidoService } from './detalles-pedido.service';
import { DetallePedido } from './detallesPedidos.entity';

@Module({
  imports: [TypeOrmModule.forFeature([DetallePedido])],
  controllers: [DetallesPedidoController],
  providers: [DetallesPedidoService]
})
export class DetallesPedidoModule {}
