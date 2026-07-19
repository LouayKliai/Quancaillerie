import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ConfigQuincaillerie } from './entities/config-quincaillerie.entity';
import { UpdateConfigDto } from './dto/update-config.dto';

@Injectable()
export class ConfigService {
  constructor(
    @InjectRepository(ConfigQuincaillerie)
    private readonly repo: Repository<ConfigQuincaillerie>,
  ) {}

  async getOrCreate(): Promise<ConfigQuincaillerie> {
    let config = await this.repo.findOneBy({ id: 1 });
    if (!config) {
      config = this.repo.create({ id: 1, nom: '', adresse: '' });
      config = await this.repo.save(config);
    }
    return config;
  }

  async update(dto: UpdateConfigDto): Promise<ConfigQuincaillerie> {
    let config = await this.getOrCreate();
    Object.assign(config, dto);
    return this.repo.save(config);
  }
}
