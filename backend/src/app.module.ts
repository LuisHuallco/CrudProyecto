import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConferenciasModule } from './conferencias/conferencias.module';
import { AsistentesModule } from './asistentes/asistentes.module';
import { InscripcionesModule } from './inscripciones/inscripciones.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '1234',
      database: 'gestion_conferencias',
      autoLoadEntities: true,
      synchronize: true,
    }),
    ConferenciasModule,
    AsistentesModule,
    InscripcionesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}