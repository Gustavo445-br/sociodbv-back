import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateSocioDto } from './dto/create-socio.dto';
import { UpdateSocioDto } from './dto/update-socio.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Socio } from './entities/socio.entity';
import { IsNull, Repository } from 'typeorm';

@Injectable()
export class SociosService {

  constructor(@InjectRepository(Socio) private sociosRepository: Repository<Socio>) { }

  async create(createSocioDto: CreateSocioDto) {


    const codigoSocio = await this.gerarCodigo();
    const createSocio = { ...createSocioDto, codigoSocio };

    try {
      console.log("Criando sócio com dados:", createSocio);
      return await this.sociosRepository.save(createSocio);

    } catch (error) {
      console.log("ARRROZZ")
      const message = error instanceof Error ? error.message : 'Erro desconhecido';
      throw new BadRequestException('Erro ao criar sócio: ' + message);
    }

  }

  async gerarCodigo(tamanho: number = 6): Promise<string> {
    const caracteres = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let codigo = "";

    for (let i = 0; i < tamanho; i++) {
      const indice = Math.floor(Math.random() * caracteres.length);
      codigo += caracteres[indice];
    }

    const codigoExistente = await this.sociosRepository.findOne({ where: { codigoSocio: codigo } });

    if (codigoExistente) {
      return this.gerarCodigo(tamanho); // Gerar um novo código se já existir
    }

    return codigo;
  }

  findAll() {

    return this.sociosRepository
      .createQueryBuilder('socio')

      .leftJoinAndSelect(
        'socio.planosSocios',
        'planoSocio',
        'planoSocio.dataFim IS NULL'
      )

      .leftJoinAndSelect(
        'planoSocio.plano',
        'plano'
      )

      .getMany();

  }

  async findOne(id: number): Promise<Socio | null> {
    const socio = await this.sociosRepository.findOne({ where: { id } });
    if (!socio) {
      throw new NotFoundException('Sócio não encontrado');
    }
    return socio;
  }

  async update(id: number, updateSocioDto: UpdateSocioDto): Promise<Socio | null> {
    var result = await this.sociosRepository.update(id, updateSocioDto);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    const resultadoRemove = await this.sociosRepository.delete(id);
    if (resultadoRemove.affected === 0) {
      throw new NotFoundException('Sócio não encontrado');
    }
  }
}
