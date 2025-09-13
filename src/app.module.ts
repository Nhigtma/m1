import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PostgresConnectionOptions } from 'typeorm/driver/postgres/PostgresConnectionOptions';
import { AuthModule } from './auth/auth.module';
import { ClientesModule } from './clientes/clientes.module';
import { DevolucionesModule } from './devoluciones/devoluciones.module';
import { PedidosModule } from './pedidos/pedidos.module';
import { ProductosModule } from './productos/productos.module';
import { UsuariosModule } from './usuarios/usuarios.module';
import { DetallesPedidoModule } from './detalles-pedido/detalles-pedido.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env'
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService): PostgresConnectionOptions => ({
        name: 'admin',
        type: 'postgres', // Explicitly typed as 'postgres'
        host: configService.get('DB_HOST'),
        port: configService.get<number>('DB_PORT'),
        username: configService.get('DB_USERNAME_PRIMARY'),
        password: configService.get('DB_PASSWORD_PRIMARY'),
        database: configService.get('DB'),
        entities: [__dirname + '/**/*.entity{.ts,.js}'],
        synchronize: true,
        logging: true,
      }),
      inject: [ConfigService]
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService): PostgresConnectionOptions => ({
        name: 'employee',
        type: 'postgres', // Explicitly typed as 'postgres'
        host: configService.get('DB_HOST'),
        port: configService.get<number>('DB_PORT'),
        username: configService.get('DB_USERNAME_SECOND'),
        password: configService.get('DB_PASSWORD_SECOND'),
        database: configService.get('DB'),
        entities: [__dirname + '/**/*.entity{.ts,.js}'],
        synchronize: true,
        logging: true,
      }),
      inject: [ConfigService]
    }),
    UsuariosModule,
    ClientesModule,
    PedidosModule,
    AuthModule,
    ProductosModule,
    DevolucionesModule,
    DetallesPedidoModule,
  ]
})
export class AppModule {}