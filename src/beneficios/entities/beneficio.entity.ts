import { Plano } from 'src/planos/entities/plano.entity';
import { Entity, PrimaryGeneratedColumn, Column, ManyToMany, JoinTable } from 'typeorm';

@Entity('beneficios')
export class Beneficio {

  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ length: 140 })
  nome!: string;

  @Column({ length: 255 })
  descricao!: string;

  @ManyToMany(() => Plano, (plano) => plano.beneficios)
  @JoinTable()
  planos!: Plano[];
}