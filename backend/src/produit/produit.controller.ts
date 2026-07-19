import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  Query,
  ParseIntPipe,
  UseInterceptors,
  UploadedFile,
  BadRequestException,
  Res,
  NotFoundException,
} from '@nestjs/common';
import { Response } from 'express';
import { FileInterceptor } from '@nestjs/platform-express';
import { ProduitService } from './produit.service';

interface UploadedFile {
  fieldname: string; originalname: string; encoding: string;
  mimetype: string; size: number; buffer: Buffer;
}
import { CreateProduitDto } from './dto/create-produit.dto';
import { UpdateProduitDto } from './dto/update-produit.dto';

@Controller('produits')
export class ProduitController {
  constructor(private readonly produitService: ProduitService) {}

  @Get('stock-faible')
  findStockFaible() {
    return this.produitService.findStockFaible();
  }

  @Get()
  findAll(@Query('search') search?: string) {
    return this.produitService.findAll(search);
  }

  @Get(':id/image')
  async getImage(
    @Param('id', ParseIntPipe) id: number,
    @Res() res: Response,
  ) {
    try {
      const stream = await this.produitService.serveImage(id);
      res.set({ 'Content-Type': 'image/jpeg', 'Cache-Control': 'public, max-age=31536000' });
      stream.pipe(res);
    } catch {
      throw new NotFoundException('Image introuvable');
    }
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.produitService.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateProduitDto) {
    return this.produitService.create(dto);
  }

  @Post(':id/image')
  @UseInterceptors(FileInterceptor('image'))
  async uploadImage(
    @Param('id', ParseIntPipe) id: number,
    @UploadedFile() file: UploadedFile,
  ) {
    if (!file) throw new BadRequestException('Fichier image requis');
    return this.produitService.uploadImage(id, file);
  }

  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateProduitDto,
  ) {
    return this.produitService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.produitService.remove(id);
  }
}
