import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Conferencia } from './entities/conferencia.entity';
import { CreateConferenciaDto } from './dto/create-conferencia.dto';
import { UpdateConferenciaDto } from './dto/update-conferencia.dto';

import { Inscripcion } from '../inscripciones/entities/inscripcion.entity';
import { Asistente } from '../asistentes/entities/asistente.entity';

@Injectable()
export class ConferenciasService {

  constructor(
    @InjectRepository(Conferencia)
    private conferenciaRepository: Repository<Conferencia>,

    @InjectRepository(Inscripcion)
    private inscripcionRepository: Repository<Inscripcion>,

    @InjectRepository(Asistente)
    private asistenteRepository: Repository<Asistente>,
  ) {}

  async create(createConferenciaDto: CreateConferenciaDto) {
    const conferencia = this.conferenciaRepository.create(createConferenciaDto);
    return await this.conferenciaRepository.save(conferencia);
  }

  async findAll() {
    return await this.conferenciaRepository.find();
  }

  async findOne(id: number) {
    const conferencia = await this.conferenciaRepository.findOne({
      where: { conferencia_id: id },
    });

    if (!conferencia) {
      throw new NotFoundException('Conferencia no encontrada');
    }

    return conferencia;
  }

  async update(id: number, updateConferenciaDto: UpdateConferenciaDto) {
    await this.conferenciaRepository.update(id, updateConferenciaDto);
    return this.findOne(id);
  }

  async remove(id: number) {
    const conferencia = await this.findOne(id);
    return await this.conferenciaRepository.remove(conferencia);
  }

  async obtenerAsistentes(id: number) {
    return await this.inscripcionRepository
      .createQueryBuilder('i')
      .innerJoin(
        Asistente,
        'a',
        'a.asistente_id = i.asistente_id'
      )
      .select([
        'a.asistente_id AS asistente_id',
        'a.nombre AS nombre',
        'a.apellido AS apellido',
        'a.correo AS correo',
        'a.telefono AS telefono',
      ])
      .where('i.conferencia_id = :id', { id })
      .getRawMany();
  }

}