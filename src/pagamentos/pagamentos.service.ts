import {
  Injectable,
  NotFoundException
} from '@nestjs/common';

import {
  Repository
} from 'typeorm';

import {
  InjectRepository
} from '@nestjs/typeorm';

import {
  CreatePagamentoDto
} from './dto/create-pagamento.dto';

import {
  UpdatePagamentoDto
} from './dto/update-pagamento.dto';

import {
  Pagamento
} from './entities/pagamento.entity';

@Injectable()
export class PagamentosService {

  constructor(

    @InjectRepository(Pagamento)
    private pagamentosRepository:
      Repository<Pagamento>

  ) { }

  async create(
    createPagamentoDto:
      CreatePagamentoDto
  ) {
    const dados = { ...createPagamentoDto, data: new Date(createPagamentoDto.data) };
    return this.pagamentosRepository.save(
      dados
    );

  }

  async findAll():
    Promise<Pagamento[]> {

    const resultado = await this.pagamentosRepository.find({

      relations: [
        'planoSocio',
        'planoSocio.plano',
        'planoSocio.socio'
      ]

    });

    console.log("pagamentos", resultado);

    return resultado;

  }

  async findOne(
    id: number
  ): Promise<Pagamento | null> {

    return this.pagamentosRepository.findOne({

      where: { id },

      relations: [
        'planoSocio'
      ]

    });

  }

  async update(
    id: number,
    updatePagamentoDto:
      UpdatePagamentoDto
  ) {

    await this.pagamentosRepository.update(
      id,
      updatePagamentoDto
    );

    return this.findOne(id);

  }

  async remove(
    id: number
  ): Promise<void> {

    const resultadoRemove =
      await this.pagamentosRepository.delete(id);

    if (
      resultadoRemove.affected === 0
    ) {

      throw new NotFoundException(
        'Pagamento não encontrado'
      );

    }

  }

}