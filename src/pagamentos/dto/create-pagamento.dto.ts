import {IsDate, IsNumber, IsString, Length } from "class-validator";

export class CreatePagamentoDto {
    @IsNumber()
    planoSocioId!: number;

    @IsNumber()
    valor!: number;

    @IsString()
    data!: string;

    @IsNumber()
    parcela!: number;

    @IsNumber()
    mes!: number;
}
