import { TypeOrmModule } from '@nestjs/typeorm';
import { Module } from '@nestjs/common';
import { SociosModule } from './socios/socios.module';
import { Socio } from './socios/entities/socio.entity';
import { BeneficiosModule } from './beneficios/beneficios.module';
import { Beneficio } from './beneficios/entities/beneficio.entity';
import { PlanosModule } from './planos/planos.module';
import { Plano } from './planos/entities/plano.entity';
import { PlanosSociosModule } from './planos-socios/planos-socios.module';
import { PlanoSocio } from './planos-socios/entities/planos-socio.entity';
import { PagamentosModule } from './pagamentos/pagamentos.module';
import { Pagamento } from './pagamentos/entities/pagamento.entity';

const conexaoBancoDados = TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'gustavo',
      password: '12340986',
      database: 'sociodbv',
      entities: [Socio, Beneficio, Plano, PlanoSocio, Pagamento],
      synchronize: true,
    })

@Module({
  imports: [conexaoBancoDados, SociosModule, BeneficiosModule, PlanosModule, PlanosSociosModule, PagamentosModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
