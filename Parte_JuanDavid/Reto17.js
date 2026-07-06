"use strict";

/*
    Reto: Laboratorio de alcance
    Autor: Juan David Valencia Carrillo
    
*/


// Ámbito global


const mensaje = "Soy una variable global.";

console.log("Ámbito global:");
console.log(mensaje);


// Ámbito de función


function mostrarFuncion() {

    const mensaje = "Soy una variable de función.";

    console.log("\nÁmbito de función:");
    console.log(mensaje);

    
    // Ámbito de bloque
    

    if (true) {

        const mensaje = "Soy una variable de bloque.";

        console.log("\nÁmbito de bloque:");
        console.log(mensaje);

    }

    console.log("\nDespués del bloque:");
    console.log(mensaje);

}

mostrarFuncion();


// Shadowing


console.log("\nEjemplo de Shadowing:");

const nombre = "Juan";

function ejemploShadowing() {

    const nombre = "Carlos";

    console.log("Dentro de la función:", nombre);

}

ejemploShadowing();

console.log("Fuera de la función:", nombre);


// Error de alcance


try {

    console.log(mensajeBloque);

} catch (error) {

    console.log("\nError capturado:");
    console.log(error.message);

}


// Versión refactorizada


console.log("\nVariables con nombres claros:");

const usuarioGlobal = "Administrador";

function mostrarUsuario() {

    const usuarioFuncion = "Profesor";

    if (true) {

        const usuarioBloque = "Estudiante";

        console.log(usuarioBloque);

    }

    console.log(usuarioFuncion);

}

mostrarUsuario();

console.log(usuarioGlobal);