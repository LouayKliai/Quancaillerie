import {
  Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn,
} from 'typeorm';
import { Facture } from './facture.entity';

@Entity()
export class LigneFacture {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int', nullable: false })
  facture_id: number;

  @Column({ type: 'int', nullable: false })
  produit_id: number;

  @Column({ type: 'varchar', length: 255, nullable: false })
  nom_produit: string;

  @Column({ type: 'int', nullable: false })
  quantite: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: false })
  prix_unitaire: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: false })
  sous_total: number;

  @ManyToOne(() => Facture, facture => facture.lignes, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'facture_id' })
  facture: Facture;
}
