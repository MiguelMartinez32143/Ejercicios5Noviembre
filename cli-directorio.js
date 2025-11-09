'use strict';
const fs = require('fs');
const readline = require('readline');

const NOMBRE_ARCHIVO = "agenda.txt";

// ==========================================================
// 1. Configuración de Lectura (Readline)
// ==========================================================

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

/**
 * Función para hacer preguntas al usuario usando Promesas.
 * @param {string} query La pregunta a mostrar al usuario.
 * @returns {Promise<string>} La respuesta del usuario.
 */
function preguntar(query) {
    return new Promise(resolve => rl.question(query, resolve));
}

// ==========================================================
// 2. Carga de Módulos Adaptados (Ejercicios 1 a 5)
// ==========================================================

// Estos módulos ahora exportan una función 'run'
const uno = require('./uno.js'); 
const dos = require('./dos.js'); 
const tres = require('./tres.js'); 
const cuatro = require('./cuatro.js'); 
const cinco = require('./cinco.js'); 

// ==========================================================
// 3. Funciones de Agenda (Se mantienen)
// ==========================================================

/**
 * Guarda los contactos iniciales en el archivo agenda.txt.
 */
function guardarContactosIniciales() {
    const contactos = [
        "Tipo de Documento: CC, Número de Documento: 1001202162, Nombre: JOAN SEBASTIAN, Apellidos: BORDA CASTIBLANCO, Celular: 3105885793, Correo Electrónico: johansebastianborda@gmail.com",
        "Tipo de Documento: CC, Número de Documento: 1015397949, Nombre: DAVID ALEJANDRO, Apellidos: APARICIO ROMERO, Celular: 3204308710, Correo Electrónico: davidaar05@gmail.com",
        "Tipo de Documento: CC, Número de Documento: 1016009825, Nombre: MIGEL ESTEBAN, Apellidos: MARTINEZ VARON, Celular: 3219404978, Correo Electrónico: miguelmartinezvaron32143@gmail.com",
        "Tipo de Documento: CC, Número de Documento: 1019989868, Nombre: STEBAN, Apellidos: CARRIZOSA ORTEGON, Celular: 3006898362, Correo Electrónico: carrizosaortegon.steban@gmail.com",
        "Tipo de Documento: CC, Número de Documento: 1028481891, Nombre: DAVID SANTIAGO, Apellidos: CAMELO CRUZ, Celular: 3193866413, Correo Electrónico: dilanbcm@gmail.com",
        "Tipo de Documento: CC, Número de Documento: 1029520748, Nombre: JOSEPH NICOLAS, Apellidos: TORRES CASTELBLANCO, Celular: 3122224003, Correo Electrónico: josephnicolastorres6@gmail.com",
        "Tipo de Documento: CC, Número de Documento: 1047041996, Nombre: ANDRES CAMILO, Apellidos: GUARDIA ALTAMAR, Celular: 3017852867, Correo Electrónico: chamolocoporsiempre@gmail.com",
        "Tipo de Documento: CC, Número de Documento: 1070384473, Nombre: NATALIA, Apellidos: AVILAN LAROTTA, Celular: 3105281043, Correo Electrónico: nataliaavilan24@gmail.com",
        "Tipo de Documento: CC, Número de Documento: 1141114537, Nombre: OSCAR FELIPE, Apellidos: GUACANEME SANCHEZ, Celular: 3125056545, Correo Electrónico: guacanemeoscarfelipe@gmail.com",
        "Tipo de Documento: CC, Número de Documento: 1142714477, Nombre: DANNA VALENTINA, Apellidos: DIAZ GUALDRON, Celular: 3229150145, Correo Electrónico: dannadiazgualdron@gmail.com",
        "Tipo de Documento: CC, Número de Documento: 1193552312, Nombre: DIEGO ALEJANDRO, Apellidos: SANCHEZ LOPEZ, Celular: 3026826919, Correo Electrónico: hiphopclan99@gmail.com",
        "Tipo de Documento: CC, Número de Documento: 80154727, Nombre: MARIO DAVIS, Apellidos: AGUILLON PUENTES, Celular: 3188676690, Correo Electrónico: aguillondavis@gmail.com",
        "Tipo de Documento: TI, Número de Documento: 1013117356, Nombre: JULIAN ANDRES, Apellidos: MONROY MELO, Celular: 3112237515, Correo Electrónico: julianjamm321123@gmail.com",
        "Tipo de Documento: TI, Número de Documento: 1028486643, Nombre: SAMUEL ANDRES, Apellidos: PINZON MONROY, Celular: 3203985749, Correo Electrónico: yosoyanel02@gmail.com",
        "Tipo de Documento: TI, Número de Documento: 1071914553, Nombre: JHOJAN STIVEN, Apellidos: SILVA GARCIA, Celular: 3115867655, Correo Electrónico: jhojansilva0302@gmail.com",
        "Tipo de Documento: TI, Número de Documento: 1072746935, Nombre: JOHAN SEBASTIAN, Apellidos: RODRIGUEZ GONZALEZ, Celular: 3053039737, Correo Electrónico: johansebastian201107@gmail.com",
        "Tipo de Documento: CC, Número de Documento: 1001329164, Nombre: MISCHAELL ANDRES, Apellidos: PULIDO SALDAÑA, Celular: 3227336328, Correo Electrónico: katerinaguilar12345@gmail.com",
        "Tipo de Documento: CC, Número de Documento: 80166347, Nombre: ERWIN, Apellidos: JOYA PULIDO, Celular: 3196479318, Correo Electrónico: ejoya7@soy.sena.edu.co",
        "Tipo de Documento: CC, Número de Documento: 1013117179, Nombre: DAVID SANTIAGO, Apellidos: GIL CIFUENTES, Celular: 3133568187, Correo Electrónico: gilsantiagodepa@gmail.com"
    ];
    try {
        const contenido = contactos.join('\n') + '\n';
        fs.writeFileSync(NOMBRE_ARCHIVO, contenido, 'utf-8');
        console.log("Agenda inicial guardada con los datos de ejemplo.");
    } catch (e) {
        console.error(`Ocurrió un error al guardar la agenda: ${e.message}`);
    }
}

/**
 * Busca y muestra un contacto por número de documento o celular.
 */
async function buscarContacto() {
    try {
        const terminoBuscar = await preguntar("Ingresa el número de documento o celular que quieres buscar: ");
        
        const data = fs.readFileSync(NOMBRE_ARCHIVO, 'utf-8');
        const lineas = data.split('\n').filter(linea => linea.trim() !== '');
        
        let encontrado = false;
        console.log("\n--- Resultados de la búsqueda ---");
        for (const linea of lineas) {
            if (linea.includes(terminoBuscar)) {
                console.log(linea);
                encontrado = true;
                break;
            }
        }
        
        if (!encontrado) {
            console.log(`No se encontró un contacto con el término '${terminoBuscar}'.`);
        }
    } catch (e) {
        if (e.code === 'ENOENT') {
            console.log(`El archivo ${NOMBRE_ARCHIVO} no se encontró. Asegúrate de haber iniciado la agenda.`);
        } else {
            console.error(`Ocurrió un error al buscar: ${e.message}`);
        }
    }
}

/**
 * Muestra todas las entradas de la agenda.
 */
function verAgenda() {
    try {
        const data = fs.readFileSync(NOMBRE_ARCHIVO, 'utf-8');
        console.log("\n--- Tu agenda completa ---");
        const contenidoLimpio = data.split('\n').filter(linea => linea.trim() !== '').join('\n');
        console.log(contenidoLimpio);
    } catch (e) {
        if (e.code === 'ENOENT') {
            console.log(`Aún no tienes entradas en tu agenda (archivo ${NOMBRE_ARCHIVO} no encontrado).`);
        } else {
            console.error(`Ocurrió un error al ver la agenda: ${e.message}`);
        }
    }
}

/**
 * Modifica un contacto existente por su número de documento o celular.
 */
async function modificarContacto() {
    try {
        const terminoModificar = await preguntar("Ingresa el número de documento o celular del contacto a modificar: ");
        
        let data = fs.readFileSync(NOMBRE_ARCHIVO, 'utf-8');
        let lineas = data.split('\n');
        let encontrado = false;
        let nuevasLineas = [];

        for (const linea of lineas) {
            if (linea.includes(terminoModificar) && linea.trim() !== '') {
                console.log(`Contacto encontrado: ${linea.trim()}`);
                
                const tipoDoc = await preguntar("Ingresa el nuevo Tipo de Documento: ");
                const numDoc = await preguntar("Ingresa el nuevo Número de Documento: ");
                const nombre = await preguntar("Ingresa el nuevo Nombre: ");
                const apellidos = await preguntar("Ingresa los nuevos Apellidos: ");
                const celular = await preguntar("Ingresa el nuevo Número de Celular: ");
                const correo = await preguntar("Ingresa el nuevo Correo Electrónico: ");
                
                const nuevaLinea = `Tipo de Documento: ${tipoDoc}, Número de Documento: ${numDoc}, Nombre: ${nombre}, Apellidos: ${apellidos}, Celular: ${celular}, Correo Electrónico: ${correo}`;
                
                nuevasLineas.push(nuevaLinea);
                encontrado = true;
                console.log("El contacto ha sido modificado exitosamente.");
            } else if (linea.trim() !== '') {
                nuevasLineas.push(linea.trim());
            }
        }
        
        if (!encontrado) {
            console.log(`No se encontró un contacto con el término '${terminoModificar}'.`);
        } else {
            fs.writeFileSync(NOMBRE_ARCHIVO, nuevasLineas.join('\n') + '\n', 'utf-8');
        }
    } catch (e) {
        if (e.code === 'ENOENT') {
            console.log(`El archivo ${NOMBRE_ARCHIVO} no se encontró.`);
        } else {
            console.error(`Ocurrió un error al modificar el contacto: ${e.message}`);
        }
    }
}

/**
 * Elimina un contacto por su número de documento o celular.
 */
async function eliminarContacto() {
    try {
        const terminoEliminar = await preguntar("Ingresa el número de documento o celular del contacto a eliminar: ");
        
        let data = fs.readFileSync(NOMBRE_ARCHIVO, 'utf-8');
        let lineas = data.split('\n');
        let encontrado = false;
        let nuevasLineas = [];

        for (const linea of lineas) {
            if (!linea.includes(terminoEliminar) && linea.trim() !== '') {
                nuevasLineas.push(linea.trim());
            } else if (linea.includes(terminoEliminar)) {
                encontrado = true;
            }
        }
        
        if (encontrado) {
            fs.writeFileSync(NOMBRE_ARCHIVO, nuevasLineas.join('\n') + '\n', 'utf-8');
            console.log(`El contacto con el término '${terminoEliminar}' ha sido eliminado.`);
        } else {
            console.log(`No se encontró un contacto con el término '${terminoEliminar}'.`);
        }
    } catch (e) {
        if (e.code === 'ENOENT') {
            console.log(`El archivo ${NOMBRE_ARCHIVO} no se encontró.`);
        } else {
            console.error(`Ocurrió un error al eliminar el contacto: ${e.message}`);
        }
    }
}

// ==========================================================
// 4. Función Principal (Main)
// ==========================================================

async function main() {
    guardarContactosIniciales();
    
    while (true) {
        console.log("\n--- Menú de Agenda ---");
        console.log("1. Buscar un contacto");
        console.log("2. Ver toda la agenda");
        console.log("3. Modificar un contacto");
        console.log("4. Eliminar un contacto");
        console.log("------------------------");
        console.log("5. Ejecutar Ejercicio 1 (Calcular Edad)");
        console.log("6. Ejecutar Ejercicio 2 (Clases/OOP)");
        console.log("7. Ejecutar Ejercicio 3 (Conversor de Moneda)"); // Nuevo 3
        console.log("8. Ejecutar Ejercicio 4 (Lista Interactiva)");  // Nuevo 4
        console.log("9. Ejecutar Ejercicio 5 (Fetch API)");          // Fetch
        console.log("Escribe 'salir' para terminar");
        
        const choice = (await preguntar("Elige una opción: ")).trim().toLowerCase();
        
        switch (choice) {
            case '1':
                await buscarContacto();
                break;
            case '2':
                verAgenda();
                break;
            case '3':
                await modificarContacto();
                break;
            case '4':
                await eliminarContacto();
                break;
            case '5':
                await uno.run(rl); 
                break;
            case '6':
                dos.run(); 
                break;
            case '7':
                await tres.run(rl); 
                break;
            case '8':
                await cuatro.run(rl); 
                break;
            case '9':
                await cinco.run(); 
                break;
            case 'salir':
                console.log("¡Hasta luego!");
                rl.close();
                return;
            default:
                console.log("Opción no válida. Intenta de nuevo.");
        }
    }
}

// Iniciar la aplicación
main();
