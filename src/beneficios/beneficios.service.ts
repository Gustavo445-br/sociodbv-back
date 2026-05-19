import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { CreateBeneficioDto } from "./dto/create-beneficio.dto";
import { UpdateBeneficioDto } from "./dto/update-beneficio.dto";
import { InjectRepository } from "@nestjs/typeorm";
import { Beneficio } from "./entities/beneficio.entity";
import { Repository } from "typeorm";
import { async, find } from "rxjs";

@Injectable()
export class BeneficiosService {

  constructor(@InjectRepository(Beneficio) private beneficiosRepository: Repository<Beneficio>) { }

  async create(createBeneficioDto: CreateBeneficioDto) {
    return this.beneficiosRepository.save(createBeneficioDto);
  }

  async findAll(): Promise<Beneficio[]> {
    return this.beneficiosRepository.find();
  }

  async findOne(id: number): Promise<Beneficio | null> {
    const beneficio = await this.beneficiosRepository.findOne({ where: { id } });
    if (!beneficio) {
      throw new NotFoundException('Benefício não encontrado');
    }
    return beneficio;
  }

  async update(id: number, updateBeneficioDto: UpdateBeneficioDto) {
    await this.beneficiosRepository.update(id, updateBeneficioDto);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    const resultadoRemove = await this.beneficiosRepository.delete(id);
    if (resultadoRemove.affected === 0) {
      throw new NotFoundException('Benefício não encontrado');
    }
  }
}
