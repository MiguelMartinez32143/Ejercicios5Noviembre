'use strict';
// Ejercicio 35 Adaptado: Conversor de Moneda (Usa API externa)

// NOTA: Esta API es solo de ejemplo, puede tener limitaciones o cambiar.
const API_URL = 'https://api.exchangerate-api.com/v4/latest/USD';

/**
 * Función que se ejecuta desde directorio.js
 * @param {readline.Interface} rl - La interfaz readline.
 */
async function run(rl) {
    console.log("\n--- Ejercicio 3: Conversor de Moneda (USD) ---");
    const preguntar = (query) => new Promise(resolve => rl.question(query, resolve));
    
    try {
        console.log("Cargando tasas de cambio...");
        
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error(`Error al obtener tasas: ${response.status} - ${response.statusText}`);
        }
        
        const data = await response.json();
        const rates = data.rates;

        // Pedir entrada
        const montoStr = await preguntar("Ingresa el monto en USD a convertir: ");
        const moneda = (await preguntar("Ingresa el código de moneda destino (ej: EUR, COP, JPY): ")).toUpperCase();

        const monto = parseFloat(montoStr);

        if (isNaN(monto) || monto <= 0) {
            console.error("\n❌ Monto inválido. Debe ser un número positivo.");
            return;
        }

        if (!rates[moneda]) {
            console.error(`\n❌ Moneda destino '${moneda}' no soportada por esta API.`);
            return;
        }

        const resultado = monto * rates[moneda];
        
        console.log(`\n💵 Resultado: $${monto.toFixed(2)} USD son ${resultado.toFixed(2)} ${moneda}`);
        
    } catch (e) {
        console.error('\n❌ Ocurrió un error en la conversión:', e.message);
    }
    console.log("------------------------------------------\n");
}

module.exports = {
    run
};
