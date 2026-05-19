import {IsDate, IsNumber, IsString, Length } from "class-validator";

export class CreatePagamentoDto {
    @IsNumber()
    planoSocioId!: number;

    @IsNumber()
    valor!: number;

    @IsDate()
    data!: Date;

    @IsNumber()
    parcela!: number;

    @IsNumber()
    mes!: number;
}
