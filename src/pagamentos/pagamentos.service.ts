import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreatePagamentoDto } from './dto/create-pagamento.dto';
import { UpdatePagamentoDto } from './dto/update-pagamento.dto';
import { In, Repository } from 'typeorm';
import { Pagamento } from './entities/pagamento.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class PagamentosService {

  constructor(
    @InjectRepository(Pagamento)
    private pagamentosRepository: Repository<Pagamento>
  ) { }

  async create(createPagamentoDto: CreatePagamentoDto) {
    return this.pagamentosRepository.save(createPagamentoDto);
  }

  async findAll(): Promise<Pagamento[]> {
    return this.pagamentosRepository.find({
      relations: ['planosSocios'],
    });
  }

  async findOne(id: number): Promise<Pagamento | null> {
    return this.pagamentosRepository.findOne({
      where: { id },
      relations: ['planosSocios'],
    });
  }

  async update(id: number, updatePagamentoDto: UpdatePagamentoDto) {
    await this.pagamentosRepository.update(id, updatePagamentoDto);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    const resultadoRemove = await this.pagamentosRepository.delete(id);

    if (resultadoRemove.affected === 0) {
      throw new NotFoundException('Pagamento não encontrado');
    }
  }

  async removePlanoSocio(pagamentoId: number, planoSocioId: number) {
    await this.pagamentosRepository
      .createQueryBuilder()
      .relation(Pagamento, 'planosSocios')
      .of(pagamentoId)
      .remove(planoSocioId);

    return this.findOne(pagamentoId);
  }
}