import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { PlanosSociosService } from './planos-socios.service';
import { CreatePlanosSocioDto } from './dto/create-planos-socio.dto';

@Controller('planos-socios')
export class PlanosSociosController {

  constructor(
    private readonly planosSociosService: PlanosSociosService
  ) {}

  @Post()
  create(@Body() createPlanosSocioDto: CreatePlanosSocioDto) {
    return this.planosSociosService.create(createPlanosSocioDto);
  }

  @Get()
  findAll() {
    return this.planosSociosService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.planosSociosService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
  ) {
    return this.planosSociosService.update(+id);
  }
}