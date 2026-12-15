import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { PracticaService } from './practica.service';
import { queryObjects } from 'v8';
import { stringify } from 'querystring';
import { AnyTlsaRecord } from 'dns';

@Controller('practica')
export class PracticaController {
    constructor(
        private readonly practicaService: PracticaService
    ){}


    @Get(`saludo/:nombre`)
    saludo(@Param(`nombre`)nombre:string){
        return this.practicaService.saludar(nombre);
    }
    
    @Get(`suma`)
    suma(@Query(`numero1`)numero1:string,
        @Query(`numero2`)numero2: string,
        ): any{
        return this.practicaService.sumar(numero1, numero2);
    }

    @Post(`calculadora`)
    calculadora(@Body() 
        Body:{numero1:string; numero2: string, operacion: string}
        ): any{
        return this.practicaService.calculadora(Body);
    }

    @Get('tabla/:numero/:hasta')
    tablaMultiplicar(
        @Param('numero') numero: string,
        @Param('hasta') hasta: string,
    ): Array<{ expresion: string; resultado: number }> {
        return this.practicaService.tablaMultiplicar(numero, hasta);
    }

    @Post(`promedio`)
    promedio(@Body() body:{numeros: number[]}
    ): any{
        return this.practicaService.promedio(body.numeros);
    }

    // Peticion get con param que calcule el area de un triangulo
    @Get('calcula/areaT/:altura/:base')
    areaTriangulo(
        @Param('altura') numero1: string,
        @Param('base') numero2: string,
    ): number {
        return this.practicaService.areaTriangulo(numero1, numero2);
    }
}
