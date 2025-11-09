'use strict';
const readline = require('readline'); // Necesitamos readline aquí también

function calcularEdad(fechaNacimiento) {
    const hoy = new Date();
    const nacimiento = new Date(fechaNacimiento);
    if (isNaN(nacimiento.getTime())) throw new Error('Fecha inválida. Usa formato AAAA-MM-DD');

    let edad = hoy.getFullYear() - nacimiento.getFullYear();
    const mesDiff = hoy.getMonth() - nacimiento.getMonth();
    
    // Ajuste por si aún no cumple años este mes
    if (mesDiff < 0 || (mesDiff === 0 && hoy.getDate() < nacimiento.getDate())) {
        edad--;
    }
    return edad;
}

/**
 * Función que se ejecuta desde directorio.js
 * @param {readline.Interface} rl - La interfaz readline pasada desde directorio.js
 */
async function run(rl) {
    console.log("\n--- Ejercicio 1: Calcular Edad ---");
    // Usamos el método de Promesa para preguntar, al igual que en directorio.js
    const preguntar = (query) => new Promise(resolve => rl.question(query, resolve));
    
    try {
        const val = await preguntar("Ingresa la fecha de nacimiento (AAAA-MM-DD): ");
        const fecha = val.trim();
        const edad = calcularEdad(fecha);
        console.log(`\n🎉 Edad: ${edad} años\n`);
    } catch (e) {
        console.error(`\n❌ Error: ${e.message}\n`);
    }
}

module.exports = {
    run // Exportamos la función que ejecuta el ejercicio
};
