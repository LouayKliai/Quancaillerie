import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProduitFournisseur } from './entities/produit-fournisseur.entity';
import { ProduitFournisseurController } from './produit-fournisseur.controller';
import { ProduitFournisseurService } from './produit-fournisseur.service';

@Module({
  imports: [TypeOrmModule.forFeature([ProduitFournisseur])],
  controllers: [ProduitFournisseurController],
  providers: [ProduitFournisseurService],
})
export class ProduitFournisseurModule {}
