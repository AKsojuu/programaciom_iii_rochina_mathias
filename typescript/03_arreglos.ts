const numeros: number[] = [1, 2, 3, 4, 5];
console.log("Arreglo de números:", numeros);

const nombres: Array<string> = ["Juan", "María", "Pedro"];
console.log("Arreglo de nombres:", nombres);

const booleanos: boolean[] = [true, false, true];
console.log("Arreglo de booleanos:", booleanos);

// Accediendo a elementos del arreglo
console.log("Primer número:", numeros[0]);
console.log("Segundo nombre:", nombres[1]);
console.log("Tercer valor booleano:", booleanos[2]);

// Modificando elementos del arreglo
numeros[2] = 10;
console.log("Arreglo de números modificado:", numeros);

// Longitud del arreglo
console.log("Longitud del arreglo de números:", numeros.length);
console.log("Longitud del arreglo de nombres:", nombres.length);
console.log("Longitud del arreglo de booleanos:", booleanos.length);

//Incluir un nuevo elemento al final del arreglo
nombres.push("Ana");
console.log("Arreglo de nombres después de agregar un elemento:", nombres);

//Eliminar el último elemento del arreglo
nombres.pop();
console.log("Arreglo de nombres después de eliminar el último elemento:", nombres);




type Producto = {
  id: number;
  nombre: string;
  precio: number;
  disponible: boolean;
};

const producto1: Producto = {
  id: 1,
  nombre: "Camiseta",
  precio: 19.99,
  disponible: true,
};

const producto2: Producto = {
  id: 2,
  nombre: "Pantalón",
  precio: 39.99,
  disponible: true,
};

const producto3: Producto = {
  id: 3,
  nombre: "Zapatos",
  precio: 59.99,
  disponible: false,
};

const productos: Producto[] = [producto1, producto2, producto3];
console.log("Arreglo de productos:", productos);

const catalogo: Array<Producto>= [
    {id: 1, nombre: "Camiseta", precio: 19.99, disponible: true},
    {id: 2, nombre: "Pantalón", precio: 39.99, disponible: true},
    {id: 3, nombre: "Zapatos", precio: 59.99, disponible: false},
];

console.log("Catalogo de productos:", catalogo);
if (catalogo.length > 0) {
  console.log("El primer producto del catálogo es:", catalogo[0]);
  console.log("El segundo producto del catálogo es:", catalogo[1]);
  console.log("El tercer producto del catálogo es:", catalogo[2]);
}else {
  console.log("El catálogo está vacío.");
}

//.nombre  .precio .disponible

//Filtrando productos disponibles
const productosDisponibles: Producto[] = catalogo.filter(producto => producto.disponible);
console.log("Productos disponibles:", productosDisponibles);

//Mapeando nombres de productos
const nombresProductos: string[] = catalogo.map(producto => producto.nombre);
console.log("Nombres de productos:", nombresProductos);