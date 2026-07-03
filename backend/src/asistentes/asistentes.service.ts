import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Asistente } from './entities/asistente.entity';
import { CreateAsistenteDto } from './dto/create-asistente.dto';
import { UpdateAsistenteDto } from './dto/update-asistente.dto';

@Injectable()
export class AsistentesService {

  constructor(
    @InjectRepository(Asistente)
    private asistenteRepository: Repository<Asistente>,
  ) {}

  async create(createAsistenteDto: CreateAsistenteDto) {
    const asistente = this.asistenteRepository.create(createAsistenteDto);
    return await this.asistenteRepository.save(asistente);
  }

  async findAll() {
    return await this.asistenteRepository.find();
  }

  async findOne(id: number) {
    const asistente = await this.asistenteRepository.findOne({
      where: { asistente_id: id },
    });

    if (!asistente) {
      throw new NotFoundException('Asistente no encontrado');
    }

    return asistente;
  }

  async update(id: number, updateAsistenteDto: UpdateAsistenteDto) {
    await this.asistenteRepository.update(id, updateAsistenteDto);
    return this.findOne(id);
  }

  async remove(id: number) {
    const asistente = await this.findOne(id);
    return await this.asistenteRepository.remove(asistente);
  }
}