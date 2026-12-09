const notasCurso: number[] = [45, -1, 78, 0, 92, 100, 61, -50, 65];

let notasAprobadas: number = 0;
let notasReprobadas: number = 0;
let notasInvalidas: number = 0;

for (const nota of notasCurso) {
    if (nota < 0) {
        notasInvalidas++;
        console.log(`Nota invalida: ${nota}`);
    } else if (nota <= 60) {
        notasReprobadas++;
        console.log(`Nota reprobada: ${nota}`);
    } else {
        notasAprobadas++;
        console.log(`Nota aprobada: ${nota}`);
    }
}

console.log(`Aprobadas: ${notasAprobadas}`);
console.log(`Reprobadas: ${notasReprobadas}`);
console.log(`Invalidas: ${notasInvalidas}`);
