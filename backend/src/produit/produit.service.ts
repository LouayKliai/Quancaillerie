import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { Produit } from './entities/produit.entity';
import { CreateProduitDto } from './dto/create-produit.dto';
import { UpdateProduitDto } from './dto/update-produit.dto';
import { MinioService } from '../minio/minio.service';

interface UploadedFile {
  fieldname: string; originalname: string; encoding: string;
  mimetype: string; size: number; buffer: Buffer;
}

@Injectable()
export class ProduitService {
  constructor(
    @InjectRepository(Produit)
    private readonly produitRepo: Repository<Produit>,
    private readonly minioService: MinioService,
  ) {}

  findAll(search?: string): Promise<Produit[]> {
    if (search) {
      return this.produitRepo.find({
        where: { nom: Like(`%${search}%`) },
        order: { id: 'ASC' },
      });
    }
    return this.produitRepo.find({ order: { id: 'ASC' } });
  }

  findStockFaible(): Promise<Produit[]> {
    return this.produitRepo
      .createQueryBuilder('produit')
      .where('produit.quantite_stock <= produit.seuil_minimal')
      .orderBy('produit.quantite_stock', 'ASC')
      .getMany();
  }

  async findOne(id: number): Promise<Produit> {
    const produit = await this.produitRepo.findOneBy({ id });
    if (!produit) {
      throw new NotFoundException(`Produit #${id} introuvable`);
    }
    return produit;
  }

  async create(dto: CreateProduitDto): Promise<Produit> {
    const produit = this.produitRepo.create(dto);
    return this.produitRepo.save(produit);
  }

  async update(id: number, dto: UpdateProduitDto): Promise<Produit> {
    const produit = await this.findOne(id);
    Object.assign(produit, dto);
    return this.produitRepo.save(produit);
  }

  async remove(id: number): Promise<void> {
    const produit = await this.findOne(id);
    await this.produitRepo.remove(produit);
  }

  async uploadImage(id: number, file: UploadedFile): Promise<Produit> {
    const produit = await this.findOne(id);
    const key = `produit-${id}`;
    await this.minioService.putObject(key, file.buffer, file.buffer.length, file.mimetype);
    produit.image_url = `http://localhost:3000/api/produits/${id}/image`;
    return this.produitRepo.save(produit);
  }

  async serveImage(id: number): Promise<NodeJS.ReadableStream> {
    const key = `produit-${id}`;
    return this.minioService.getObject(key);
  }
}
