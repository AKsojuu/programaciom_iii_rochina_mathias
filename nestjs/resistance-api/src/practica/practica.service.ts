import { Body, Injectable } from '@nestjs/common';

@Injectable()
export class PracticaService {

    saludar(nombre:string):any{
        return {
            mensaje: "Consulta exitosa",
            saludo: "Hola estimado,"+nombre
        }
    }
    
    sumar(numero1:string, numero2: string):any{
        return {
            mensaje: "Suma exitosa",
            resultado: Number(numero1)+Number(numero2)
        }
    }
    
    calculadora(body: any): any {
    const numero1Number: number = Number(body.numero1);
    const numero2Number: number = Number(body.numero2);
    let resultado: number | null = null;

    if (body.operacion === 'suma') {
        resultado = numero1Number + numero2Number;
    } else if (body.operacion === 'resta') {
        resultado = numero1Number - numero2Number;
    } else if (body.operacion === 'multiplicacion') {
        resultado = numero1Number * numero2Number;
    } else if (body.operacion === 'division') {
        if (numero2Number !== 0) {
            resultado = numero1Number / numero2Number;
        }
    }
    
    return {
        mensaje: resultado !== null ? 'Operacion Exitosa' : 'Operacion no valida',
        resultado: resultado !== null ? resultado : 'Operacion',
        };
    }

    tablaMultiplicar(
    numero: string,
    hasta: string,
    ): Array<{ expresion: string; resultado: number }> {
    const numeroNumber: number = Number(numero);
    const hastaNumber: number = Number(hasta);
    const filas: Array<{ expresion: string; resultado: number }> = [];
        for (let i = 1; i <= hastaNumber; i++) {
            filas.push({
                expresion: `${numeroNumber} x ${i}`,
                resultado: numeroNumber * i,
            });
        }
        return filas;
    }

    promedio(numeros: number[]):any{
        let suma: number=0;
        for(let i=0;i<= numeros.length;i++){
            suma+=numeros[i];
        }
        return {
            mensaje:"Operacion exitosa",
            promedioCalculado: suma/numeros.length
        };
    }

    areaTriangulo(altura: string, base: string): number {
        const alturaNumber: number = Number(altura);
        const baseNumber: number = Number(base);
        return (baseNumber * alturaNumber) / 2;
    }
}   