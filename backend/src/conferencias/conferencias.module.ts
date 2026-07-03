import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { ConferenciasService } from './conferencias.service';
import { ConferenciasController } from './conferencias.controller';

import { Conferencia } from './entities/conferencia.entity';
import { Inscripcion } from '../inscripciones/entities/inscripcion.entity';
import { Asistente } from '../asistentes/entities/asistente.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Conferencia,
      Inscripcion,
      Asistente
    ]),
  ],
  controllers: [ConferenciasController],
  providers: [ConferenciasService],
})
export class ConferenciasModule {}