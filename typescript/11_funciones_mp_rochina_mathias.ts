function calcularHorasTotales(horasPorClase: number, clases: number): number {
    return horasPorClase * clases;
}

const horasPorClase: number = 2; // en horas
const clases: number = 15;

const horasTotales: number = calcularHorasTotales(horasPorClase, clases);
console.log(`Las horas totales del curso son: ${horasTotales} horas`);

function calcularNotaFinal(notaBase: number, peso: number, penalizacion: number): number {
    return notaBase * peso - penalizacion;
}

const notaBase: number = 90;
const peso: number = 0.85; // 85% del peso
const penalizacion: number = 5; // puntos perdidos por entrega tardía

const notaFinal: number = calcularNotaFinal(notaBase, peso, penalizacion);
console.log(`La nota final es: ${notaFinal} puntos`);

function puedeInscribirse(cupos: number, ocupados: number, minimo: number, edad: number, edadMinima: number): boolean {
    const cuposLibres: number = cupos - ocupados;
    return cuposLibres >= minimo && edad >= edadMinima;
}
const autorizado: boolean = puedeInscribirse(30, 25, 1, 21, 18);
console.log(`¿Puede inscribirse? ${autorizado ? "Sí" : "No"}`);

function calcularAvance(horasPlanificadas: number, horasEstudiadas: number, dias: number):
{
    diferenciaPorDia: number;
    diferenciaTotal: number;
    cumplida: boolean;
    observacion: string;
} {
    const diferenciaPorDia: number = horasEstudiadas - horasPlanificadas;
    const diferenciaTotal: number = diferenciaPorDia * dias;
    const cumplida: boolean = horasEstudiadas >= horasPlanificadas;
    return {
        diferenciaPorDia,
        diferenciaTotal,
        cumplida,
        observacion: cumplida ? "Meta de estudio cumplida" : "Faltan horas de estudio"
    };
}

const avance = calcularAvance(2, 3, 30);
console.log(`Diferencia por día: ${avance.diferenciaPorDia} horas`);
console.log(`Diferencia total: ${avance.diferenciaTotal} horas`);
console.log(`Cumplida: ${avance.cumplida ? "Sí" : "No"}`);
console.log(avance.observacion);

interface EstadoCurso {
    cupos: number;
    ocupados: number;
    minimo: number;
    asistencia: number;
    asistenciaMinima: number;
}

function evaluarEstadoCurso(estado: EstadoCurso): string {
    const { cupos, ocupados, minimo, asistencia, asistenciaMinima } = estado;
    const puedeContinuar = cupos - ocupados >= minimo && asistencia >= asistenciaMinima;

    if (puedeContinuar) {
        return "Curso en buen estado";
    } else {
        return "Alerta del curso";
    }
}

const estadoActual: EstadoCurso = {
    cupos: 30,
    ocupados: 25,
    minimo: 1,
    asistencia: 90,
    asistenciaMinima: 70
};

const mensajeEstado: string = evaluarEstadoCurso(estadoActual);
console.log(mensajeEstado);

let saldoEstudiante: number = 70;
let saldoPlataforma: number = 50;
const limiteMonedero: number = 100;
const reservaPlataforma: number = 10;

function recargarMonedero(cantidadSolicitada: number): void {
    if (!Number.isInteger(cantidadSolicitada) || cantidadSolicitada <= 0) {
        console.log("Cantidad solicitada inválida. Debe ser un número entero positivo.");
        return;
    } else {
        const espacioDisponible: number = limiteMonedero - saldoEstudiante;
        if (cantidadSolicitada > espacioDisponible) {
            console.log(`No se puede recargar. La cantidad excede el límite del monedero. Espacio disponible: $${espacioDisponible}`);
            return;
        } else if (saldoPlataforma - cantidadSolicitada < reservaPlataforma) {
            console.log("No se puede recargar. La plataforma quedaría por debajo de la reserva mínima.");
            return;
        } else {
            saldoEstudiante += cantidadSolicitada;
            saldoPlataforma -= cantidadSolicitada;
            console.log(`Recarga exitosa. Saldo del estudiante: $${saldoEstudiante}, Saldo de la plataforma: $${saldoPlataforma}`);
        }
        console.log(`saldo del estudiante: $${saldoEstudiante}`);
    }
}

recargarMonedero(20);
recargarMonedero(40);

console.table({ saldoEstudiante, saldoPlataforma });
