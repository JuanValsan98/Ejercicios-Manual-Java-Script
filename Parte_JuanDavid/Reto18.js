"use strict";

/*
    Reto: Hoisting bajo investigación
    Autor: Juan David Valencia Carrillo
    
*/

console.log("====== HOISTING BAJO INVESTIGACIÓN ======\n");


// Caso 1: Declaración de función


console.log("CASO 1: Declaración de función");

try {

    saludar();

} catch (error) {

    console.log(error.message);

}

function saludar() {

    console.log("Hola desde una función declarada.");

}


// Caso 2: Expresión de función


console.log("\nCASO 2: Expresión de función");

try {

    despedirse();

} catch (error) {

    console.log(error.message);

}

const despedirse = function () {

    console.log("Hasta luego.");

};


// Caso 3: var


console.log("\nCASO 3: var");

try {

    console.log(numeroVar);

} catch (error) {

    console.log(error.message);

}

var numeroVar = 100;


// Caso 4: let


console.log("\nCASO 4: let");

try {

    console.log(numeroLet);

} catch (error) {

    console.log(error.message);

}

let numeroLet = 200;


// Caso 5: const


console.log("\nCASO 5: const");

try {

    console.log(numeroConst);

} catch (error) {

    console.log(error.message);

}

const numeroConst = 300;


// Tabla resumen


console.log("\n====== TABLA RESUMEN ======");

console.table([

    {
        Caso: "Función declarada",
        Resultado: "Funciona antes de declararla",
        Explicación: "El motor eleva la función completa."
    },

    {
        Caso: "Expresión de función",
        Resultado: "Genera error",
        Explicación: "La variable aún no está inicializada."
    },

    {
        Caso: "var",
        Resultado: "undefined",
        Explicación: "Se eleva la declaración, no el valor."
    },

    {
        Caso: "let",
        Resultado: "ReferenceError",
        Explicación: "Existe una zona temporal muerta."
    },

    {
        Caso: "const",
        Resultado: "ReferenceError",
        Explicación: "También tiene zona temporal muerta."
    }

]);


// Código refactorizado


console.log("\n====== VERSIÓN REFACTORIZADA ======");

function multiplicar(a, b) {

    return a * b;

}

const sumar = function (a, b) {

    return a + b;

};

let numero1 = 15;
const numero2 = 25;
var numero3 = 35;

console.log("Multiplicación:", multiplicar(4, 5));
console.log("Suma:", sumar(10, 20));
console.log("Variables:", numero1, numero2, numero3);