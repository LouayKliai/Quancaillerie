import { Controller, Get, Query } from '@nestjs/common';
import { RapportsService } from './rapports.service';

@Controller('rapports')
export class RapportsController {
  constructor(private readonly rapportsService: RapportsService) {}

  @Get('produits-plus-vendus')
  produitsPlusVendus(
    @Query('date_debut') dateDebut?: string,
    @Query('date_fin') dateFin?: string,
  ) {
    return this.rapportsService.produitsPlusVendus(dateDebut, dateFin);
  }

  @Get('ventes-par-periode')
  ventesParPeriode(
    @Query('granularite') granularite?: 'jour' | 'semaine' | 'mois',
  ) {
    return this.rapportsService.ventesParPeriode(granularite);
  }
}
