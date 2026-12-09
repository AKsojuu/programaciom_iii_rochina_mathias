class Estudiante {
    nombre: string;
    energia: number;
    constructor(nombre: string, energia: number) {
        this.nombre = nombre;
        this.energia = energia;
    }

    estudiar(consumo: number, descanso: number): void {
        if (consumo > this.energia) {
            throw new Error(`El consumo no puede ser mayor que la energia disponible`);
        }
        this.energia -= consumo + descanso;
        console.log(`${this.nombre} ha estudiado. Energia restante: ${this.energia}`);
    }
}
const ana = new Estudiante(`Ana Lopez`, 7000);
const luis = new Estudiante(`Luis Torres`, 5000);
const sofia = new Estudiante(`Sofia Mora`, 6000);

console.log(`Nombre del estudiante:`, ana.nombre);
console.log(`Energia del estudiante:`, ana.energia);

ana.estudiar(3000, 1000);
