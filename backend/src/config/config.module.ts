import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigQuincaillerie } from './entities/config-quincaillerie.entity';
import { ConfigController } from './config.controller';
import { ConfigService } from './config.service';

@Module({
  imports: [TypeOrmModule.forFeature([ConfigQuincaillerie])],
  controllers: [ConfigController],
  providers: [ConfigService],
})
export class ConfigModule {}
