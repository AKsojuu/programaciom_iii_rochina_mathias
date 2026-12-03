const energiaRecibida ="8500";
const recargaEnergia: number=1500;

//Conversion de string a numero usando parseInt
const energiaTotal = parseInt(energiaRecibida)+recargaEnergia;
console.log(`Energia total: ${energiaTotal}`);

//Otra formda conversion usando el operador unario+
const energiaTotalNumero = Number(energiaRecibida)+ recargaEnergia;
console.log(`Energia total:${energiaTotalNumero}`);

//Otra forma de conversion usando el operador unario +
const energiaTotal2 = + energiaRecibida + recargaEnergia;
console.log(`Energia total usando operador +${energiaTotal2}`);

//Conversion de numero a string
const energiaTotalString = energiaTotal.toString();
console.log(`energia total usando tostring ${energiaTotalString}`)

const energiaTotalString2 ="255.7";
const energiaTotalFloat = parseFloat(energiaTotalString2)+ recargaEnergia;
console.log(`energia total usando parsefloat${energiaTotalFloat}`);