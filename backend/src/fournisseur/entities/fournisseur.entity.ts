import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { ProduitFournisseur } from '../../produit-fournisseur/entities/produit-fournisseur.entity';

@Entity()
export class Fournisseur {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255, nullable: false })
  nom: string;

  @Column({ type: 'varchar', length: 20, nullable: false })
  telephone: string;

  @OneToMany(() => ProduitFournisseur, pf => pf.fournisseur)
  produits: ProduitFournisseur[];
}
