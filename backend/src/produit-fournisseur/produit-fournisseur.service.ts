import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProduitFournisseur } from './entities/produit-fournisseur.entity';
import { CreateProduitFournisseurDto } from './dto/create-produit-fournisseur.dto';

@Injectable()
export class ProduitFournisseurService {
  constructor(
    @InjectRepository(ProduitFournisseur)
    private readonly repo: Repository<ProduitFournisseur>,
  ) {}

  findByProduit(produitId: number): Promise<ProduitFournisseur[]> {
    return this.repo.find({
      where: { produit_id: produitId },
      relations: { fournisseur: true },
      order: { id: 'ASC' },
    });
  }

  async add(produitId: number, dto: CreateProduitFournisseurDto): Promise<ProduitFournisseur> {
    const existing = await this.repo.findOneBy({
      produit_id: produitId,
      fournisseur_id: dto.fournisseur_id,
    });
    if (existing) {
      throw new ConflictException('Ce fournisseur est déjà associé à ce produit');
    }
    return this.repo.save(
      this.repo.create({ produit_id: produitId, ...dto }),
    );
  }

  async remove(produitId: number, fournisseurId: number): Promise<void> {
    const pf = await this.repo.findOneBy({
      produit_id: produitId,
      fournisseur_id: fournisseurId,
    });
    if (!pf) {
      throw new NotFoundException('Association produit-fournisseur introuvable');
    }
    await this.repo.remove(pf);
  }
}
