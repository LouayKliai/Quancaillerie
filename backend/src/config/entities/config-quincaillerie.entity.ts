import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class ConfigQuincaillerie {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255, nullable: false })
  nom: string;

  @Column({ type: 'text', nullable: false })
  adresse: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  telephone: string | null;
}
