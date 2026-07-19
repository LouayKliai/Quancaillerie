import { IsNumber, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class LigneFactureDto {
  @IsNumber()
  @Type(() => Number)
  produit_id: number;

  @IsNumber()
  @Min(1)
  @Type(() => Number)
  quantite: number;
}
