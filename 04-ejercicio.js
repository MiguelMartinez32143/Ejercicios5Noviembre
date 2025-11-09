'use strict';
// Ejercicio 37 Adaptado: Lista Interactiva de Tareas (Manipulación en Consola)

let listaTareas = ["Comprar leche", "Hacer ejercicio", "Programar en Node.js"];

function mostrarLista() {
    if (listaTareas.length === 0) {
        console.log("  (La lista de tareas está vacía)");
        return;
    }
    listaTareas.forEach((tarea, index) => {
        console.log(`  ${index + 1}. ${tarea}`);
    });
}

/**
 * Función que se ejecuta desde directorio.js
 * @param {readline.Interface} rl - La interfaz readline.
 */
async function run(rl) {
    console.log("\n--- Ejercicio 4: Lista de Tareas (Consola) ---");
    const preguntar = (query) => new Promise(resolve => rl.question(query, resolve));
    
    while (true) {
        console.log("\n--- Tareas Actuales ---");
        mostrarLista();
        console.log("\nOpciones: [A]gregar, [E]liminar, [S]alir del ejercicio");
        
        const opcion = (await preguntar("Elige una opción (A/E/S): ")).trim().toUpperCase();

        if (opcion === 'A') {
            const nuevaTarea = await preguntar("Agrega la nueva tarea: ");
            if (nuevaTarea.trim()) {
                listaTareas.push(nuevaTarea.trim());
                console.log(`\n✅ Tarea '${nuevaTarea.trim()}' agregada.`);
            }
        } else if (opcion === 'E') {
            const indiceStr = await preguntar("Número de tarea a eliminar: ");
            const indice = parseInt(indiceStr, 10);
            
            if (isNaN(indice) || indice < 1 || indice > listaTareas.length) {
                console.log("\n❌ Número de tarea inválido.");
            } else {
                const [eliminada] = listaTareas.splice(indice - 1, 1);
                console.log(`\n🗑️ Tarea '${eliminada}' eliminada.`);
            }
        } else if (opcion === 'S') {
            break;
        } else {
            console.log("\n⚠️ Opción no reconocida. Intenta de nuevo.");
        }
    }
    console.log("\nSaliendo del Ejercicio 4.");
    console.log("----------------------------------------------\n");
}

module.exports = {
    run
};
