console.log("Enumeraciones en TypeScript");
enum NivelCurso {
  Basico = "Basico",
  Intermedio = "Intermedio",
  Avanzado = "Avanzado",
}

const nivelFavorito: NivelCurso = NivelCurso.Intermedio;
console.log("Nivel favorito:", nivelFavorito);

enum EstadoMatricula {
  Activo = 1,
  Inactivo,
  Retirado,
}

const estadoActual: EstadoMatricula = EstadoMatricula.Activo;
console.log("Estado actual:", estadoActual);

console.log("Uniones en TypeScript");
type ID = number | string;

const id1: ID = 123;
console.log("ID 1:", id1);

const id2: ID = "EST-123";
console.log("ID 2:", id2);

type Resultado = "Aprobado" | "Reprobado";

const resultado1: Resultado = "Aprobado";
console.log("Resultado 1:", resultado1);

console.log("Uniones de literal types en TypeScript");
type Modalidad = "Virtual" | "Presencial" | "Hibrida";

const modalidad1: Modalidad = "Virtual";
console.log("Modalidad 1:", modalidad1);

const modalidad2: Modalidad = "Hibrida";
console.log("Modalidad 2:", modalidad2);

type Valoracion = 1 | 2 | 3 | 4 | 5;
const valoracion: Valoracion = 4;
console.log("Valoración del curso (estrellas):", valoracion);
