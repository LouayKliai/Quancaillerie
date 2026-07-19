import { Controller, Get, Put, Body } from '@nestjs/common';
import { ConfigService } from './config.service';
import { UpdateConfigDto } from './dto/update-config.dto';

@Controller('config')
export class ConfigController {
  constructor(private readonly configService: ConfigService) {}

  @Get()
  get() {
    return this.configService.getOrCreate();
  }

  @Put()
  update(@Body() dto: UpdateConfigDto) {
    return this.configService.update(dto);
  }
}
