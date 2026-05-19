import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  OneToMany
} from 'typeorm';

import { PlanoSocio } from '../../planos-socios/entities/planos-socio.entity';

@Entity()
export class Socio {

  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ length: 255 })
  nome!: string;

  @Column({ length: 20 })
  telefone!: string;

  @Column({ length: 255, unique: true })
  email!: string;

  @Column({ length: 6 })
  codigoSocio!: string;

  @OneToMany(
    () => PlanoSocio,
    planoSocio => planoSocio.socio
  )
  planosSocios!: PlanoSocio[];
    static pagamentos: any;

}

export { PlanoSocio };
