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