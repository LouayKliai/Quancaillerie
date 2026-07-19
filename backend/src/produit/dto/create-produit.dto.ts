import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsNumber,
  Min,
  MaxLength,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateProduitDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  nom: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  @Type(() => Number)
  prix: number;

  @IsNumber()
  @Min(0)
  @IsOptional()
  @Type(() => Number)
  quantite_stock?: number;

  @IsNumber()
  @Min(0)
  @IsOptional()
  @Type(() => Number)
  seuil_minimal?: number;

  @IsString()
  @IsOptional()
  @MaxLength(500)
  image_url?: string;
}
