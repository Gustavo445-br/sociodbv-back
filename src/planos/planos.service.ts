import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { CreatePlanoDto } from "./dto/create-plano.dto";
import { UpdatePlanoDto } from "./dto/update-plano.dto";
import { InjectRepository } from "@nestjs/typeorm";
import { Plano } from "./entities/plano.entity";
import { Repository } from "typeorm";

@Injectable()
export class PlanosService {

  constructor(
    @InjectRepository(Plano)
    private planosRepository: Repository<Plano>
  ) { }

  async create(createPlanoDto: CreatePlanoDto) {
    return this.planosRepository.save(createPlanoDto);
  }

  async findAll(): Promise<Plano[]> {
    return this.planosRepository.find({
      relations: ['beneficios'],
    });
  }

  // método que traz um plano específico, incluindo seus benefícios
  async findOne(id: number): Promise<Plano | null> {
    const plano = await this.planosRepository.findOne({
      where: { id },
      relations: ['beneficios'],
    });

    if (!plano) {
      throw new NotFoundException('Plano não encontrado');
    }
    return plano;
  }

  async update(id: number, updatePlanoDto: UpdatePlanoDto) {
    await this.planosRepository.update(id, updatePlanoDto);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    const resultadoRemove = await this.planosRepository.delete(id);

    if (resultadoRemove.affected === 0) {
      throw new NotFoundException('Plano não encontrado');
    }
  }

  async addBeneficio(planoId: number, beneficioId: number) {

    const plano = await this.planosRepository.findOne({
      where: { id: planoId },
      relations: ['beneficios'],
    });

    if (!plano) {
      throw new NotFoundException('Plano não encontrado');
    }

    const beneficioJaExiste = plano.beneficios.some(
      beneficio => beneficio.id === beneficioId
    );

    if (beneficioJaExiste) {
      throw new BadRequestException(
        'Esse benefício já foi adicionado ao plano'
      );
    }

    await this.planosRepository
      .createQueryBuilder()
      .relation(Plano, 'beneficios')
      .of(planoId)
      .add(beneficioId);

    return this.findOne(planoId);
  }
  async removeBeneficio(planoId: number, beneficioId: number) {
    await this.planosRepository
      .createQueryBuilder()
      .relation(Plano, 'beneficios')
      .of(planoId)
      .remove(beneficioId);

    return this.findOne(planoId);
  }
}