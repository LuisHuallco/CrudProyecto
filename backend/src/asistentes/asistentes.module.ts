import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AsistentesService } from './asistentes.service';
import { AsistentesController } from './asistentes.controller';
import { Asistente } from './entities/asistente.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Asistente])],
  controllers: [AsistentesController],
  providers: [AsistentesService],
})
export class AsistentesModule {}