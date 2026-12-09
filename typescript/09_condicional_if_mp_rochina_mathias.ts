const puntajeTareas: number = 40;
const puntajeExamen: number = 30;
const puntajeParticipacion: number = 20;

const puntajeTotal: number = puntajeTareas + puntajeExamen + puntajeParticipacion;

let clasificacion: "Reprobado" | "Regular" | "Bueno" | "Excelente";

if (puntajeTotal < 50) {
    clasificacion = "Reprobado";
} else if (puntajeTotal >= 50 && puntajeTotal < 70) {
    clasificacion = "Regular";
} else if (puntajeTotal >= 70 && puntajeTotal < 90) {
    clasificacion = "Bueno";
} else {
    clasificacion = "Excelente";
}

console.log(`Puntaje total: ${puntajeTotal}, Clasificacion: ${clasificacion}`);

const asistencia: number = 90;
const asistenciaMinima: number = 70;
const notaFinal: number = 75;
const notaMinima: number = 60;

const estadoCurso: string = asistencia >= asistenciaMinima && notaFinal >= notaMinima
    ? "Curso aprobado"
    : "Curso reprobado";
console.log(`Estado del curso: ${estadoCurso}`);

const notaExamenRecuperacion: number | null = null;

const notaExamenNormal: number = 55;

const notaConsiderada: number = notaExamenRecuperacion ?? notaExamenNormal; //Toma el valor del que si tiene datos
console.log(`Nota considerada: ${notaConsiderada}`);
