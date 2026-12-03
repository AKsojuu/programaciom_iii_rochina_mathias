function calcularConsumo (potencia: number, tiempo: number): number {
    return potencia * tiempo;
}

const potenciamotor: number= 1000; // en watts
const tiempo: number= 2; // en horas

const consumoTotal: number = calcularConsumo(potenciamotor, tiempo);
console.log(`El consumo de energía es: ${consumoTotal} kWh`);

function calcularPotenciaEfectiva (potenciaNominal: number, eficiencia: number, perdidas: number): number {
    return potenciaNominal * eficiencia - perdidas;
}

const potenciaNominal: number= 200;
const eficiencia: number= 0.85; // 85% de eficiencia
const perdidas: number= 10; // en watts

const potenciaEfectiva: number = calcularPotenciaEfectiva(potenciaNominal, eficiencia, perdidas);
console.log(`La potencia efectiva es: ${potenciaEfectiva} watts`);

function puedeAtacar(energia: number, cosumo: number, reserva: number, temperatura: number, limiteCritico: number): boolean {
    const energiaDisponible: number = energia - cosumo;
    return energiaDisponible >= reserva && temperatura <= limiteCritico;
}
const autorizado: boolean = puedeAtacar(7000, 3000, 1000, 90, 5);
console.log(`¿Puede atacar? ${autorizado ? "Sí" : "No"}`);

function calcularBalance(produccion:number, consumo: number, horas: number):
{
    balancePorHora: number;
    balanceTotal: number;
    superavit: boolean;
    observacion: string;
}{
    const balancePorHora: number = produccion - consumo;
    const balanceTotal: number = balancePorHora * horas;
    const superavit: boolean = produccion > consumo;
    return { balancePorHora,
             balancePorHoraCalculado,
             balanceTotal, superavit,
             observacion: superavit ? "Producción excedente" : "Déficit de producción"
    };
}

const balance=calcularBalance(1000, 800, 24);
console.log(`Balance por hora: ${balance.balancePorHora}kwh`);
console.log(`Balance total: ${balance.balanceTotal}kwh`);
console.log(`Superavit:${balance.superavit ? "Sí" : "No"}`);

interface EstadoVuelo {
    energia: number;
    consumo: number;
    reserva: number;
    temperatura: number;
    limiteTecnico: number;
}

function evaluarEstadoVuelo(estado:EstadoVuelo):string {
    const {energia, consumo, reserva, temperatura, limiteTecnico} = estado;
    const puedeAtacar = energia - consumo >= reserva && temperatura <= 100 + limiteTecnico;

    if(puedeAtacar){
        return "Vuelo seguro";
    }else{
        return "Alerta de energía";
    }
}

const estadoActual: EstadoVuelo = {
    energia: 7000,
    consumo: 3000,
    reserva: 1000,
    temperatura: 90,
    limiteTecnico: 5
};

const mensajeEstado: string = evaluarEstadoVuelo(estadoActual);
console.log(mensajeEstado);

let energiaMazinger: number =7000;
let energiaInstituto: number = 5000;
const capacidadMaxima: number = 10000;
const reservaInstituto: number = 1000;

function recargaMazinger(cantidadSolicitada: number):void {
    if(!Number.isInteger(cantidadSolicitada) || cantidadSolicitada <= 0){
        console.log("Cantidad solicitada inválida. Debe ser un número entero positivo.");
        return;
    }else{
        const espacioDisponible: number = capacidadMaxima - energiaMazinger;
        if(cantidadSolicitada > espacioDisponible){
            console.log(`No se puede recargar. La cantidad solicitada excede la capacidad máxima de Mazinger. Espacio disponible: ${espacioDisponible} kWh`);
            return;
        }
        else if(energiaInstituto - cantidadSolicitada < reservaInstituto){
            console.log("No se puede recargar. La cantidad solicitada dejaría al instituto por debajo de la reserva mínima.");
            return;
        }else{
            energiaMazinger += cantidadSolicitada;
            energiaInstituto -= cantidadSolicitada;
            console.log(`Recarga exitosa. Energía de Mazinger: ${energiaMazinger} kWh, Energía del Instituto: ${energiaInstituto} kWh`);
        }
        console.log(`energia de mazinger: ${energiaMazinger} kWh`);
    }
}

recargaMazinger(2000);
recargaMazinger(4000);

console.table({energiaMazinger, energiaInstituto});