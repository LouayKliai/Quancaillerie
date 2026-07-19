import { ArrayNotEmpty, ValidateNested, IsOptional, IsString } from 'class-validator';
import { Type } from 'class-transformer';
import { LigneFactureDto } from './ligne-facture.dto';

export class CreateFactureDto {
  @IsOptional()
  @IsString()
  client_nom?: string;

  @ArrayNotEmpty()
  @ValidateNested({ each: true })
  @Type(() => LigneFactureDto)
  lignes: LigneFactureDto[];
}
