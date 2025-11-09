'use strict';
class Persona {
    constructor(nombre, edad) {
        this.nombre = nombre;
        this.edad = edad;
    }

    Saludar() {
       
        return `Hola soy ${this.nombre}`; 
    }

    CumplirEdad() {
        // Incrementa la propiedad 'edad' en 1
        this.edad++;
        // Devuelve el nuevo valor de la edad
        return this.edad;
    }
}

const persona = new Persona("José", 28); 

console.log(persona.Saludar());


console.log(persona.edad);
