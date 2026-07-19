import { IsNumber, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateProduitFournisseurDto {
  @IsNumber()
  @Type(() => Number)
  fournisseur_id: number;

  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  @Type(() => Number)
  prix_achat: number;
}
