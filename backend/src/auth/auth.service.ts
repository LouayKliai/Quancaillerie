import { Injectable, OnApplicationBootstrap, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { Admin } from './entities/admin.entity';

@Injectable()
export class AuthService implements OnApplicationBootstrap {
  constructor(
    @InjectRepository(Admin)
    private readonly adminRepo: Repository<Admin>,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async onApplicationBootstrap() {
    const username = this.configService.get<string>('ADMIN_USERNAME', 'admin')
    const password = this.configService.get<string>('ADMIN_PASSWORD', 'admin123')
    const existing = await this.adminRepo.findOneBy({ username })
    if (!existing) {
      const hash = await bcrypt.hash(password, 10)
      await this.adminRepo.save({ username, password: hash })
      console.log(`✅ Default admin created: ${username}`)
    }
  }

  async register(username: string, password: string) {
    const hash = await bcrypt.hash(password, 10);
    return this.adminRepo.save({ username, password: hash });
  }

  async login(username: string, password: string) {
    const admin = await this.adminRepo.findOneBy({ username });
    if (!admin || !(await bcrypt.compare(password, admin.password))) {
      throw new UnauthorizedException('Identifiants invalides');
    }
    const payload = { sub: admin.id, username: admin.username };
    return { access_token: this.jwtService.sign(payload) };
  }
}
