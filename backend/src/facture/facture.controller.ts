import {
  Controller, Get, Post, Param, Body, ParseIntPipe,
} from '@nestjs/common';
import { FactureService } from './facture.service';
import { CreateFactureDto } from './dto/create-facture.dto';

@Controller('factures')
export class FactureController {
  constructor(private readonly factureService: FactureService) {}

  @Post()
  create(@Body() dto: CreateFactureDto) {
    return this.factureService.create(dto);
  }

  @Get()
  findAll() {
    return this.factureService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.factureService.findOne(id);
  }
}
