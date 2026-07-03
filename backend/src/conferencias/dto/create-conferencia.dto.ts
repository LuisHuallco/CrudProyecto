import { IsDateString, IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateConferenciaDto {

  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  nombre!: string;

  @IsDateString()
  fecha!: Date;

  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  ubicacion!: string;

  @IsString()
  @IsNotEmpty()
  descripcion!: string;

}