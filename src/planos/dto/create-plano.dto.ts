import { IsNumber, IsString, Length } from "class-validator";

export class CreatePlanoDto {
  @IsString()
  @Length(2, 140)
  nome!: string;
  
  @IsNumber()
  valor!: number;
}
