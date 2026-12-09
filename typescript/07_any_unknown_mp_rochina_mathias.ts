let horasEstudio: any = "8500";
horasEstudio = 8500;
horasEstudio = true;
horasEstudio = null;

let horasEstudio2: any = "8500";
horasEstudio2 = 8500;
let horasExtra: number = 1500;
const horasTotales = horasEstudio2 + horasExtra;
console.log(`Horas totales: ${horasTotales}`); //Horas totales 10000

horasEstudio2 = "8500";
const horasTotales2 = horasEstudio2 + horasExtra; // con any no avisa el error, concatena
console.log(`Horas totales: ${horasTotales2}`);

const horasEstudio3: unknown = "8500";
if (typeof horasEstudio3 === "string") {
    const horasTotales3 = parseInt(horasEstudio3) + horasExtra;
    console.log(`Horas totales: ${horasTotales3}`);
} else {
    console.log("La lectura de horas no es un string valido");
}

function errorPlataforma(mensaje: string): never {
    throw new Error(mensaje);
}

const usuariosConectados: number = 1200;
const limiteServidor: number = 1000;
if (usuariosConectados > limiteServidor) {
    errorPlataforma("El servidor superó el límite de usuarios conectados");
}
