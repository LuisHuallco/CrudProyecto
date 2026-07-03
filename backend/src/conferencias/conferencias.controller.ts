import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ConferenciasService } from './conferencias.service';
import { CreateConferenciaDto } from './dto/create-conferencia.dto';
import { UpdateConferenciaDto } from './dto/update-conferencia.dto';

@Controller('conferencias')
export class ConferenciasController {

  constructor(
    private readonly conferenciasService: ConferenciasService,
  ) {}

  @Post()
  create(@Body() createConferenciaDto: CreateConferenciaDto) {
    return this.conferenciasService.create(createConferenciaDto);
  }

  @Get()
  findAll() {
    return this.conferenciasService.findAll();
  }
  @Get(':id/asistentes')
  obtenerAsistentes(@Param('id') id: string) {
    return this.conferenciasService.obtenerAsistentes(+id);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.conferenciasService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateConferenciaDto: UpdateConferenciaDto,
  ) {
    return this.conferenciasService.update(+id, updateConferenciaDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.conferenciasService.remove(+id);
  }

}