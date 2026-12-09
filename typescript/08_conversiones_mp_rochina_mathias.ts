const puntosRecibidos = "8500";
const puntosExtra: number = 1500;

//Conversion de string a numero usando parseInt
const puntosTotal = parseInt(puntosRecibidos) + puntosExtra;
console.log(`Puntos totales: ${puntosTotal}`);

//Otra forma de conversion usando Number
const puntosTotalNumero = Number(puntosRecibidos) + puntosExtra;
console.log(`Puntos totales: ${puntosTotalNumero}`);

//Otra forma de conversion usando el operador unario +
const puntosTotal2 = +puntosRecibidos + puntosExtra;
console.log(`Puntos totales usando operador +: ${puntosTotal2}`);

//Conversion de numero a string
const puntosTotalString = puntosTotal.toString();
console.log(`Puntos totales usando toString: ${puntosTotalString}`);

const puntosDecimal = "255.7";
const puntosTotalFloat = parseFloat(puntosDecimal) + puntosExtra;
console.log(`Puntos totales usando parseFloat: ${puntosTotalFloat}`);
