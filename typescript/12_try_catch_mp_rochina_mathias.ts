console.log(`Iniciando plataforma E-learning`);
try {
    const lectura = `{Curso:}`;
    const datos = JSON.parse(lectura);
    console.log(`Datos leidos correctamente:`, datos);
} catch (error) {
    console.log(`Error al leer los datos:`, error);
} finally {
    console.log(`Finalizando lectura de datos`);
}
console.log(`Plataforma E-learning finalizada`);
