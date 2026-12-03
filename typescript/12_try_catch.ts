console.log(`Iniciando sistema fotonico`);
try{
    const lectura=`{Energia:}`;
    const datos = JSON.parse(lectura);
    console.log(`Datos leidos correctamente:`, datos);
} catch(error) {
    console.log(`Error al leer los datos:`, error);
} finally{
    console.log(`Finalizando sistema fotonico`)
}
console.log(`Sistema fotonico finalizado`);

