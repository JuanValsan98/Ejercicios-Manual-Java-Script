"use strict";

// Variable global
const nombre = "Global";

function ejemploFuncion() {

    const nombre = "Función";

    console.log(nombre);

    if (true) {

        const nombre = "Bloque";

        console.log(nombre);
    }

    console.log(nombre);
}

console.log(nombre);

ejemploFuncion();

// Shadowing
const ciudad = "Armenia";

function mostrarCiudad() {

    const ciudad = "Pereira";

    console.log(ciudad);
}

mostrarCiudad();

console.log(ciudad);

// Error de alcance

try {

    console.log(variableInexistente);

} catch (error) {

    console.log("Error capturado:", error.message);

}

// Versión mejorada

const ciudadGlobal = "Armenia";

function ciudadLocal() {

    const ciudadInterna = "Pereira";

    console.log(ciudadInterna);
}

ciudadLocal();

console.log(ciudadGlobal);