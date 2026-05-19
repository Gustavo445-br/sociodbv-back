import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { PlanosService } from './planos.service';
import { CreatePlanoDto } from './dto/create-plano.dto';
import { UpdatePlanoDto } from './dto/update-plano.dto';

@Controller('planos')
export class PlanosController {
  planosRepository: any;
  constructor(private readonly planosService: PlanosService) { }

  @Post()
  create(@Body() createPlanoDto: CreatePlanoDto) {
    return this.planosService.create(createPlanoDto);
  }

  @Get()
  findAll() {
    return this.planosService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.planosService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePlanoDto: UpdatePlanoDto) {
    return this.planosService.update(+id, updatePlanoDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.planosService.remove(+id);
  }

  @Post(':planoId/beneficios/:beneficioId')
  addBeneficio(
    @Param('planoId') planoId: string,
    @Param('beneficioId') beneficioId: string,
  ) {
    return this.planosService.addBeneficio(+planoId, +beneficioId);
  }

  @Delete(':planoId/beneficios/:beneficioId')
  removeBeneficio(
    @Param('planoId') planoId: string,
    @Param('beneficioId') beneficioId: string,
  ) {
    return this.planosService.removeBeneficio(+planoId, +beneficioId);
  }
}
