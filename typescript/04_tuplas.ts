 type Coordenada = [number, number];
const punto: Coordenada = [10, 20];
console.log("Punto:", punto);

const otraCoordenada: Coordenada = [5, 15];
console.log("Otra Coordenada:", otraCoordenada);

// Accediendo a los elementos de la tupla
console.log("X:", punto[0]);
console.log("Y:", punto[1]);

// Modificando los elementos de la tupla
punto[0] = 30;
punto[1] = 40;
console.log("Punto modificado:", punto);

//longitud de la tupla
console.log("Longitud de la tupla:", punto.length);
type RGB = [number, number, number];
const color: RGB = [255, 0, 0];
console.log("Color RGB:", color);

// Accediendo a los elementos de la tupla
console.log("Rojo:", color[0]);
console.log("Verde:", color[1]);
console.log("Azul:", color[2]);

const a:[string, number]=[ "Edad", 30 ];
console.log("Tupla a:", a);

//Accediendo a los elementos de la tupla
console.log("Etiqueta a:", a[0]);
console.log("Valor: a", a[1]);
 
//Modificando los elementos de la tupla
a[0] = "Altura";
a[1] = 180;
console.log("Tupla a modificada:", a);

const numeroA: number = 10;
const numeroB: number = 20;
const divisionResultado: [number, number] = [numeroA / numeroB, numeroB % numeroA];
console.log("Resultado de la división:", divisionResultado);

const divisionResultado2: [number, string] = numeroB === 0
            ?[0,"Error: Division por cero"]
            :[numeroA/numeroB,"Exitoso"];
const [resultado, estado] = divisionResultado2;
if (estado === "Exitoso") {
  console.log("Resultado de la división:", resultado);
}
console.log("Resultado de la division:", resultado, "Estado:", estado);