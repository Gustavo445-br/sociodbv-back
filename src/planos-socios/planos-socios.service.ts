import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';

import {
  IsNull,
  Repository
} from 'typeorm';

import { CreatePlanosSocioDto }
from './dto/create-planos-socio.dto';

import { PlanoSocio }
from './entities/planos-socio.entity';

import { Socio }
from '../socios/entities/socio.entity';

import { Plano }
from '../planos/entities/plano.entity';

@Injectable()
export class PlanosSociosService {

  constructor(

    @InjectRepository(PlanoSocio)
    private planosSociosRepository:
      Repository<PlanoSocio>,

    @InjectRepository(Socio)
    private sociosRepository:
      Repository<Socio>,

    @InjectRepository(Plano)
    private planosRepository:
      Repository<Plano>,

  ) { }

  async create(
    createPlanosSocioDto:
      CreatePlanosSocioDto
  ) {

    const socio =
      await this.sociosRepository.findOne({

        where: {
          id:
            createPlanosSocioDto.idSocio
        }

      });

    if (!socio) {

      throw new NotFoundException(
        'Sócio não encontrado'
      );

    }

    const plano =
      await this.planosRepository.findOne({

        where: {
          id:
            createPlanosSocioDto.idPlano
        }

      });

    if (!plano) {

      throw new NotFoundException(
        'Plano não encontrado'
      );

    }

    // VERIFICA SE JÁ EXISTE
    // UM PLANO ATIVO

    const planoExistente =
      await this.planosSociosRepository.findOne({

        where: {

          socio: {
            id: socio.id
          },

          dataFim: IsNull()

        },

        relations: ['socio']

      });

    if (planoExistente) {

      throw new BadRequestException(
        'Esse sócio já possui um plano'
      );

    }

    const planoSocio =
      this.planosSociosRepository.create({

        socio,
        plano,

        dataInicio: new Date()

      });

    return await this
      .planosSociosRepository
      .save(planoSocio);

  }

  async findAll() {

    return await this
      .planosSociosRepository.find({

        where: {
          dataFim: IsNull()
        },

        relations: [
          'socio',
          'plano'
        ]

      });

  }

  async findOne(id: number) {

    const planoSocio =
      await this
        .planosSociosRepository.findOne({

          where: { id },

          relations: [
            'socio',
            'plano'
          ]

        });

    if (!planoSocio) {

      throw new NotFoundException(
        'Plano do sócio não encontrado'
      );

    }

    return planoSocio;

  }

  async update(id: number) {

    const planoSocio =
      await this
        .planosSociosRepository.findOne({

          where: { id }

        });

    if (!planoSocio) {

      throw new NotFoundException(
        'Plano do sócio não encontrado'
      );

    }

    planoSocio.dataFim =
      new Date();

    await this
      .planosSociosRepository
      .save(planoSocio);

    return planoSocio;

  }

  async remove(id: number) {

    const resultado =
      await this
        .planosSociosRepository
        .delete(id);

    if (resultado.affected === 0) {

      throw new NotFoundException(
        'Plano do sócio não encontrado'
      );

    }

  }

}