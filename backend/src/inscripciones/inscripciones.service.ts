import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Inscripcion } from './entities/inscripcion.entity';
import { CreateInscripcionDto } from './dto/create-inscripcion.dto';
import { UpdateInscripcionDto } from './dto/update-inscripcion.dto';

@Injectable()
export class InscripcionesService {

  constructor(
    @InjectRepository(Inscripcion)
    private inscripcionRepository: Repository<Inscripcion>,
  ) {}

  async create(createInscripcionDto: CreateInscripcionDto) {
  const inscripcion =
    this.inscripcionRepository.create(createInscripcionDto);

  return await this.inscripcionRepository.save(inscripcion);
}

  async findAll() {
    return await this.inscripcionRepository.find();
  }

  async findOne(id: number) {
    const inscripcion = await this.inscripcionRepository.findOne({
      where: { inscripcion_id: id },
    });

    if (!inscripcion) {
      throw new NotFoundException('Inscripción no encontrada');
    }

    return inscripcion;
  }

  async update(
  id: number,
  updateInscripcionDto: UpdateInscripcionDto,
) {
  await this.inscripcionRepository.update(id, updateInscripcionDto);
  return this.findOne(id);
}

  async remove(id: number) {
    const inscripcion = await this.findOne(id);
    return await this.inscripcionRepository.remove(inscripcion);
  }
}