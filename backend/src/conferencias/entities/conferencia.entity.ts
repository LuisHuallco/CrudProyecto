import {Entity,PrimaryGeneratedColumn,Column,CreateDateColumn,UpdateDateColumn,} from 'typeorm';

@Entity('conferencias')
export class Conferencia {

  @PrimaryGeneratedColumn()
  conferencia_id!: number;

  @Column({ length: 150 })
  nombre!: string;

  @Column({ type: 'date' })
  fecha!: Date;

  @Column({ length: 150 })
  ubicacion!: string;

  @Column('text')
  descripcion!: string;

  @CreateDateColumn()
  created_at!: Date;

  @UpdateDateColumn()
  updated_at!: Date;
}