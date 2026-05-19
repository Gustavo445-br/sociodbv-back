import { Module } from '@nestjs/common';
import { PlanosSociosService } from './planos-socios.service';
import { PlanosSociosController } from './planos-socios.controller';
import { Plano } from 'src/planos/entities/plano.entity';
import { Socio } from 'src/socios/entities/socio.entity';
import { PlanoSocio } from './entities/planos-socio.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  controllers: [PlanosSociosController],
  providers: [PlanosSociosService],
  imports: [
    TypeOrmModule.forFeature([
      PlanoSocio,
      Socio,
      Plano
    ])
  ]
})
export class PlanosSociosModule {}

  Plano
