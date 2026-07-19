import { IsString, IsOptional, MaxLength } from 'class-validator';

export class UpdateFournisseurDto {
  @IsString()
  @IsOptional()
  @MaxLength(255)
  nom?: string;

  @IsString()
  @IsOptional()
  @MaxLength(20)
  telephone?: string;
}
