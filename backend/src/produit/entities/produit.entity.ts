import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { ProduitFournisseur } from '../../produit-fournisseur/entities/produit-fournisseur.entity';

@Entity()
export class Produit {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255, nullable: false })
  nom: string;

  @Column({ type: 'text', nullable: true })
  description: string | null;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: false })
  prix: number;

  @Column({ type: 'int', default: 0 })
  quantite_stock: number;

  @Column({ type: 'int', default: 0 })
  seuil_minimal: number;

  @Column({ type: 'varchar', length: 500, nullable: true })
  image_url: string | null;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @OneToMany(() => ProduitFournisseur, pf => pf.produit)
  fournisseurs: ProduitFournisseur[];
}
