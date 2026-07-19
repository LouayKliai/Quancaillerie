import { IsString, IsNotEmpty, IsOptional, MaxLength } from 'class-validator';

export class CreateFournisseurDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  nom: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(20)
  telephone: string;
}
