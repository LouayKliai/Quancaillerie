import {
  Injectable, BadRequestException, NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource, In } from 'typeorm';
import { Facture } from './entities/facture.entity';
import { LigneFacture } from './entities/ligne-facture.entity';
import { Produit } from '../produit/entities/produit.entity';
import { CreateFactureDto } from './dto/create-facture.dto';

@Injectable()
export class FactureService {
  constructor(
    @InjectRepository(Facture)
    private readonly factureRepo: Repository<Facture>,
    @InjectRepository(Produit)
    private readonly produitRepo: Repository<Produit>,
    private readonly dataSource: DataSource,
  ) {}

  async create(dto: CreateFactureDto): Promise<Facture> {
    const ids = dto.lignes.map(l => l.produit_id);
    const produits = await this.produitRepo.findBy({ id: In(ids) });
    const produitMap = new Map(produits.map(p => [p.id, p]));

    for (const ligne of dto.lignes) {
      const produit = produitMap.get(ligne.produit_id);
      if (!produit) {
        throw new NotFoundException(`Produit #${ligne.produit_id} introuvable`);
      }
      if (produit.quantite_stock < ligne.quantite) {
        throw new BadRequestException(
          `Stock insuffisant pour "${produit.nom}" : ${produit.quantite_stock} disponible(s), ${ligne.quantite} demandé(s)`,
        );
      }
    }

    const lignes: LigneFacture[] = dto.lignes.map(l => {
      const p = produitMap.get(l.produit_id)!;
      const sousTotal = Number(p.prix) * l.quantite;
      return this.dataSource.manager.create(LigneFacture, {
        produit_id: p.id,
        nom_produit: p.nom,
        quantite: l.quantite,
        prix_unitaire: p.prix,
        sous_total: sousTotal,
      });
    });

    const total = lignes.reduce((sum, l) => sum + Number(l.sous_total), 0);

    const facture = this.factureRepo.create({ total, lignes, client_nom: dto.client_nom });
    const saved = await this.factureRepo.save(facture);

    for (const ligne of dto.lignes) {
      const p = produitMap.get(ligne.produit_id)!;
      p.quantite_stock -= ligne.quantite;
      await this.produitRepo.save(p);
    }

    return this.factureRepo.findOneOrFail({
      where: { id: saved.id },
      relations: { lignes: true },
    });
  }

  findAll(): Promise<Facture[]> {
    return this.factureRepo.find({
      relations: { lignes: true },
      order: { date: 'DESC' },
    });
  }

  async findOne(id: number): Promise<Facture> {
    const facture = await this.factureRepo.findOne({
      where: { id },
      relations: { lignes: true },
    });
    if (!facture) {
      throw new NotFoundException(`Facture #${id} introuvable`);
    }
    return facture;
  }
}
