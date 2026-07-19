import {
  Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, Unique,
} from 'typeorm';
import { Produit } from '../../produit/entities/produit.entity';
import { Fournisseur } from '../../fournisseur/entities/fournisseur.entity';

@Entity()
@Unique(['produit', 'fournisseur'])
export class ProduitFournisseur {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int', nullable: false })
  produit_id: number;

  @Column({ type: 'int', nullable: false })
  fournisseur_id: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: false })
  prix_achat: number;

  @ManyToOne(() => Produit, produit => produit.fournisseurs, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'produit_id' })
  produit: Produit;

  @ManyToOne(() => Fournisseur, fournisseur => fournisseur.produits, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'fournisseur_id' })
  fournisseur: Fournisseur;
}
