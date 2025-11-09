'use strict';
// Ejercicio 23 - Fetch API (GET) - ejemplo con jsonplaceholder

async function run() {
    console.log("\n--- Ejercicio 5: Fetch API (Node.js) ---");
    console.log('Obteniendo usuarios...');
    
    try {
        // En Node.js moderno, 'fetch' es global, como en el navegador.
        const resp = await fetch('https://jsonplaceholder.typicode.com/users'); 

        if (!resp.ok) {
             throw new Error(`Error HTTP: ${resp.status} - ${resp.statusText}`);
        }
        
        const data = await resp.json();
        
        // Mostrar solo nombres
        console.log('Usuarios obtenidos:');
        data.map(u => console.log(`- ${u.name}`));
        
    } catch (e) {
        console.error('\n❌ Error de red o en la petición:', e.message);
        console.log('------------------------------------------\n');
    }
}

module.exports = {
    run
};
