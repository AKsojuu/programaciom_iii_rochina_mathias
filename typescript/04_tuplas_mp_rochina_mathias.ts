type Avance = [number, number];
const punto: Avance = [3, 5];
console.log("Avance (módulo, lección):", punto);

const otroAvance: Avance = [1, 2];
console.log("Otro avance:", otroAvance);

// Accediendo a los elementos de la tupla
console.log("Módulo:", punto[0]);
console.log("Lección:", punto[1]);

// Modificando los elementos de la tupla
punto[0] = 4;
punto[1] = 1;
console.log("Avance modificado:", punto);

//longitud de la tupla
console.log("Longitud de la tupla:", punto.length);

type Notas = [number, number, number];
const notasParcial: Notas = [18, 15, 20];
console.log("Notas del parcial:", notasParcial);

// Accediendo a los elementos de la tupla
console.log("Tarea:", notasParcial[0]);
console.log("Lección:", notasParcial[1]);
console.log("Examen:", notasParcial[2]);

const a: [string, number] = ["Horas", 40];
console.log("Tupla a:", a);

//Accediendo a los elementos de la tupla
console.log("Etiqueta a:", a[0]);
console.log("Valor a:", a[1]);

//Modificando los elementos de la tupla
a[0] = "Minutos";
a[1] = 2400;
console.log("Tupla a modificada:", a);

const horasCompletadas: number = 10;
const horasTotales: number = 20;
const divisionResultado: [number, number] = [horasCompletadas / horasTotales, horasTotales % horasCompletadas];
console.log("Resultado de la división:", divisionResultado);

const divisionResultado2: [number, string] = horasTotales === 0
            ? [0, "Error: División por cero"]
            : [horasCompletadas / horasTotales, "Exitoso"];
const [resultado, estado] = divisionResultado2;
if (estado === "Exitoso") {
  console.log("Porcentaje de avance:", resultado);
}
console.log("Resultado de la division:", resultado, "Estado:", estado);
