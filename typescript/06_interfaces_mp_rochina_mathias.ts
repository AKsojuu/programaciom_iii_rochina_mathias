type perfil = {
  nombre: string;
  edad: number;
  correo: string;
  activo: boolean;
};

const perfil1: perfil = {
  nombre: "Ana Lopez",
  edad: 21,
  correo: "ana@elearning.com",
  activo: true
};

console.log("Perfil 1:", perfil1.nombre, perfil1.edad, perfil1.correo, perfil1.activo);

interface Curso {
    id: number,
    nombre: string,
    precio: number,
    disponible: boolean
}

const curso1: Curso = {
    id: 1,
    nombre: "Programacion Web",
    precio: 49.99,
    disponible: true
};

console.log("Curso 1:", curso1.id, curso1.nombre, curso1.precio, curso1.disponible);

const curso2: Curso = {
    id: 2,
    nombre: "Ingles Basico",
    precio: 29.99,
    disponible: true
};

console.log("Curso 2:", curso2.id, curso2.nombre, curso2.precio, curso2.disponible);

const cursos: Array<Curso> = [curso1, curso2];
console.log("Arreglo de cursos:", cursos);
cursos.forEach((curso) => {
    console.log(`- ${curso.nombre}, Precio: ${curso.precio}, Disponible: ${curso.disponible}`);
});
