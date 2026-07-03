import {Entity,PrimaryGeneratedColumn,Column,CreateDateColumn,} from 'typeorm';

@Entity('inscripciones')
export class Inscripcion {

  @PrimaryGeneratedColumn()
  inscripcion_id!: number;

  @Column()
  conferencia_id!: number;

  @Column()
  asistente_id!: number;

  @CreateDateColumn()
  fecha_registro!: Date;

}