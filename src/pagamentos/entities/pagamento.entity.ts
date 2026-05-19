import { from } from "rxjs";
import {
    Entity,
    PrimaryGeneratedColumn,
    ManyToOne,
    JoinColumn,
    Column,
} from 'typeorm';

import { PlanoSocio } from '../../planos-socios/entities/planos-socio.entity';

@Entity('pagamentos')
export class Pagamento {

    @PrimaryGeneratedColumn()
    id!: number;

    @ManyToOne(
        () => PlanoSocio,
        planoSocio => planoSocio.pagamentos
    )
    @JoinColumn({ name: 'id_plano_socio' })
    planoSocio!: PlanoSocio;

    @Column({ name: 'plano_socio' })
    planoSocioId!: number;

    @Column({ name: 'valor' })
    valor!: number;

    @Column({ name: 'data' })
    data!: Date;

    @Column({ name: 'parcela' })
    parcela!: number;

    @Column({ name: 'mes' })
    mes!: number;
    planosSocios: any;
}