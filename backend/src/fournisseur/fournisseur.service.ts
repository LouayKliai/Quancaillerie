import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Fournisseur } from './entities/fournisseur.entity';
import { CreateFournisseurDto } from './dto/create-fournisseur.dto';
import { UpdateFournisseurDto } from './dto/update-fournisseur.dto';

@Injectable()
export class FournisseurService {
  constructor(
    @InjectRepository(Fournisseur)
    private readonly repo: Repository<Fournisseur>,
  ) {}

  findAll(): Promise<Fournisseur[]> {
    return this.repo.find({ order: { id: 'ASC' } });
  }

  async findOne(id: number): Promise<Fournisseur> {
    const entity = await this.repo.findOneBy({ id });
    if (!entity) throw new NotFoundException(`Fournisseur #${id} introuvable`);
    return entity;
  }

  async create(dto: CreateFournisseurDto): Promise<Fournisseur> {
    return this.repo.save(this.repo.create(dto));
  }

  async update(id: number, dto: UpdateFournisseurDto): Promise<Fournisseur> {
    const entity = await this.findOne(id);
    Object.assign(entity, dto);
    return this.repo.save(entity);
  }

  async remove(id: number): Promise<void> {
    const entity = await this.findOne(id);
    await this.repo.remove(entity);
  }
}
