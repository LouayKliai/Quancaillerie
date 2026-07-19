import {
  Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, OneToMany,
} from 'typeorm';
import { LigneFacture } from './ligne-facture.entity';

@Entity()
export class Facture {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn()
  date: Date;

  @Column({ type: 'varchar', length: 255, nullable: true })
  client_nom?: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: false })
  total: number;

  @OneToMany(() => LigneFacture, lf => lf.facture, { cascade: true })
  lignes: LigneFacture[];
}
