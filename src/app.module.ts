// importamos el decorador 'Module'
import { Module } from '@nestjs/common';
// importamos el controlador (maneja las rutas y peticiones HTTP)
import { AppController } from './app.controller';
// importamos el servicio
import { AppService } from './app.service';
import { TaskModule } from './tasks/tasks.module';

import { TypeOrmModule } from '@nestjs/typeorm';

import { ConfigModule } from '@nestjs/config';

import { Task } from './tasks/task.entity';
/**
 * el decorador Module define una clase como un modulo
 * de NestJS
 *
 */
@Module({
  // otros modulos que este necesita
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'db.sqlite',
      entities: [Task],
      synchronize: true, // Crea las tablas, solo para desarrollo
    }),
    TaskModule,
  ],

  controllers: [AppController],
  // proveedores que seran instaciados por el inyector
  // de Nest y pueden ser compartidos
  providers: [AppService],
})
export class AppModule {}
