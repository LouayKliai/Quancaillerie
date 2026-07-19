import {
  Controller, Get, Post, Delete,
  Param, Body, ParseIntPipe,
} from '@nestjs/common';
import { ProduitFournisseurService } from './produit-fournisseur.service';
import { CreateProduitFournisseurDto } from './dto/create-produit-fournisseur.dto';

@Controller('produits/:produitId/fournisseurs')
export class ProduitFournisseurController {
  constructor(private readonly service: ProduitFournisseurService) {}

  @Get()
  findByProduit(@Param('produitId', ParseIntPipe) produitId: number) {
    return this.service.findByProduit(produitId);
  }

  @Post()
  add(
    @Param('produitId', ParseIntPipe) produitId: number,
    @Body() dto: CreateProduitFournisseurDto,
  ) {
    return this.service.add(produitId, dto);
  }

  @Delete(':fournisseurId')
  remove(
    @Param('produitId', ParseIntPipe) produitId: number,
    @Param('fournisseurId', ParseIntPipe) fournisseurId: number,
  ) {
    return this.service.remove(produitId, fournisseurId);
  }
}
