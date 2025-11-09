'use strict';
// Ejercicio 27 - Clases y OOP
class Persona {
  constructor(nombre, edad) {
    this.nombre = nombre;
    this.edad = edad;
  }
  saludar() {
    return `Hola, soy ${this.nombre} y tengo ${this.edad} años`;
  }
  cumplirAnios() {
    this.edad++;
    return this.edad;
  }
}

function run() {
    console.log("\n--- Ejercicio 2: Clases y OOP ---");
    const p = new Persona('Luis (Console)', 30);
    console.log(p.saludar());
    p.cumplirAnios();
    console.log(`¡Feliz cumpleaños! Ahora tengo ${p.edad} años.`);
    console.log("---------------------------------\n");
}

module.exports = {
    run
};
