const lecturasRadar: number[]=[450,-1,788,0,1200,1500,2000,-50,650];

let objetivosValidos: number=0;
let objetivosEnAlcanze: number=0;
let lecturasInvalidas: number=0;

for(const distancia of lecturasRadar){
    if(distancia<0){
        lecturasInvalidas++;
        console.log(`lectura invalida ${distancia}`);
    }else if(distancia<=1000){
        objetivosEnAlcanze++;
        console.log(`Objetivo en alcance: ${distancia}`);
    }else{
        objetivosValidos++;
        console.log(`Objetivo valido ${distancia}`);
    }
}

console.log(`${objetivosValidos}`);
console.log(`${objetivosEnAlcanze}`);
console.log(`${lecturasInvalidas}`);