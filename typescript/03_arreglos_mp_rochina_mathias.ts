const numeros: number[] = [1, 2, 3, 4, 5];
console.log("Arreglo de números:", numeros);

const nombres: Array<string> = ["Ana", "Luis", "Sofia"];
console.log("Arreglo de estudiantes:", nombres);

const booleanos: boolean[] = [true, false, true];
console.log("Arreglo de tareas entregadas:", booleanos);

// Accediendo a elementos del arreglo
console.log("Primer número:", numeros[0]);
console.log("Segundo estudiante:", nombres[1]);
console.log("Tercera tarea entregada:", booleanos[2]);

// Modificando elementos del arreglo
numeros[2] = 10;
console.log("Arreglo de números modificado:", numeros);

// Longitud del arreglo
console.log("Longitud del arreglo de números:", numeros.length);
console.log("Longitud del arreglo de estudiantes:", nombres.length);
console.log("Longitud del arreglo de tareas:", booleanos.length);

//Incluir un nuevo elemento al final del arreglo
nombres.push("Carlos");
console.log("Estudiantes después de agregar uno:", nombres);

//Eliminar el último elemento del arreglo
nombres.pop();
console.log("Estudiantes después de eliminar el último:", nombres);

type Curso = {
  id: number;
  nombre: string;
  precio: number;
  disponible: boolean;
};

const curso1: Curso = {
  id: 1,
  nombre: "Programacion Web",
  precio: 49.99,
  disponible: true,
};

const curso2: Curso = {
  id: 2,
  nombre: "Ingles Basico",
  precio: 29.99,
  disponible: true,
};

const curso3: Curso = {
  id: 3,
  nombre: "Bases de Datos",
  precio: 59.99,
  disponible: false,
};

const cursos: Curso[] = [curso1, curso2, curso3];
console.log("Arreglo de cursos:", cursos);

const catalogo: Array<Curso> = [
    {id: 1, nombre: "Programacion Web", precio: 49.99, disponible: true},
    {id: 2, nombre: "Ingles Basico", precio: 29.99, disponible: true},
    {id: 3, nombre: "Bases de Datos", precio: 59.99, disponible: false},
];

console.log("Catalogo de cursos:", catalogo);
if (catalogo.length > 0) {
  console.log("El primer curso del catálogo es:", catalogo[0]);
  console.log("El segundo curso del catálogo es:", catalogo[1]);
  console.log("El tercer curso del catálogo es:", catalogo[2]);
} else {
  console.log("El catálogo está vacío.");
}

//.nombre  .precio .disponible

//Filtrando cursos disponibles
const cursosDisponibles: Curso[] = catalogo.filter(curso => curso.disponible);
console.log("Cursos disponibles:", cursosDisponibles);

//Mapeando nombres de cursos
const nombresCursos: string[] = catalogo.map(curso => curso.nombre);
console.log("Nombres de cursos:", nombresCursos);
