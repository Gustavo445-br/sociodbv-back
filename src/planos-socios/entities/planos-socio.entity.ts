import {
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
  Column,
  OneToMany,
} from 'typeorm';

import { Socio } from '../../socios/entities/socio.entity';
import { Plano } from '../../planos/entities/plano.entity';
import { Pagamento } from 'src/pagamentos/entities/pagamento.entity';

@Entity('planos_socios')
export class PlanoSocio {
  some(arg0: (planoSocio: any) => boolean) {
    throw new Error('Method not implemented.');
  }

  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(
    () => Socio,
    socio => socio.planosSocios
  )
  @JoinColumn({ name: 'id_socio' })
  socio!: Socio;

  @OneToMany(
    () => Pagamento,
    pagamento => pagamento.planoSocio
  )
  pagamentos!: Pagamento[];


  
  @ManyToOne(
    () => Plano,
    plano => plano.planosSocios
  )
  @JoinColumn({ name: 'id_plano' })
  plano!: Plano;

  @Column({ name: 'data_inicio' })
  dataInicio!: Date;

  @Column({
    name: 'data_fim',
    nullable: true
  })
  dataFim!: Date;
  static pagamentos: any;

}