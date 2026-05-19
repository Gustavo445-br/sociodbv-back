import { Beneficio } from "src/beneficios/entities/beneficio.entity";
import { PlanoSocio } from "src/planos-socios/entities/planos-socio.entity";
import { Entity, PrimaryGeneratedColumn, Column, ManyToMany, OneToMany } from "typeorm";

@Entity('planos')
export class Plano {

  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ length: 140 })
  nome!: string;

  @Column()
  valor!: number;

  @ManyToMany(
    () => Beneficio,
    beneficio => beneficio.planos
  )
  beneficios!: Beneficio[];

  @OneToMany(
    () => PlanoSocio,
    planoSocio => planoSocio.plano
  )
  planosSocios!: PlanoSocio[];

}