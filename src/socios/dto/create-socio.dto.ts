import { IsString, Length } from "class-validator";

export class CreateSocioDto {
    @IsString()
    @Length(3, 255)
    nome: string;

    @IsString()
    @Length(9, 15)
    telefone: string;

    @IsString()
    @Length(3, 255)
    email: string;

}
