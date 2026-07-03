import {IsEmail,IsNotEmpty,IsString,MaxLength,} from 'class-validator';

export class CreateAsistenteDto {

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  nombre!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  apellido!: string;

  @IsEmail()
  correo!: string;

  @IsString()
  @MaxLength(20)
  telefono!: string;

}