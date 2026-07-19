import { IsString, IsNotEmpty, IsOptional } from 'class-validator';

export class UpdateConfigDto {
  @IsString()
  @IsNotEmpty()
  nom: string;

  @IsString()
  @IsNotEmpty()
  adresse: string;

  @IsString()
  @IsOptional()
  telephone?: string;
}
