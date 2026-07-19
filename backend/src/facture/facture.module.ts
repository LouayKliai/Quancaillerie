import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Facture } from './entities/facture.entity';
import { LigneFacture } from './entities/ligne-facture.entity';
import { Produit } from '../produit/entities/produit.entity';
import { FactureController } from './facture.controller';
import { FactureService } from './facture.service';

@Module({
  imports: [TypeOrmModule.forFeature([Facture, LigneFacture, Produit])],
  controllers: [FactureController],
  providers: [FactureService],
})
export class FactureModule {}
