import { IsInt } from 'class-validator';

export class CreateInscripcionDto {

  @IsInt()
  conferencia_id!: number;

  @IsInt()
  asistente_id!: number;

}