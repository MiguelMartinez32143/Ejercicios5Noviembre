'use strict';
function Persona(nombre, Apellido, edad) {
    this.nombre = nombre;
    this.Apellido = Apellido;
    this.edad = edad;
}

Persona.prototype.Saludar = function () {
    // Usando template literals (backticks `) y referenciando las propiedades
    return `Hola soy ${this.nombre} ${this.Apellido}, y tengo ${this.edad} años.`;
}

// Ejemplo de uso:
const persona1 = new Persona("Ana", "García", 30);
console.log(persona1.Saludar()); // Output: "Hola soy Ana García, y tengo 30 años."
