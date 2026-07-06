"use strict";

// Función declarada
saludar();

function saludar() {
    console.log("Hola");
}

// Expresión de función

try {

    despedir();

} catch (error) {

    console.log(error.message);

}

const despedir = function () {

    console.log("Adiós");

};

// var

console.log(numeroVar);

var numeroVar = 10;

// let

try {

    console.log(numeroLet);

} catch (error) {

    console.log(error.message);

}

let numeroLet = 20;

// const

try {

    console.log(numeroConst);

} catch (error) {

    console.log(error.message);

}

const numeroConst = 30;

console.table([
    {
        Caso: "Function",
        Resultado: "Funciona antes de declararse"
    },
    {
        Caso: "var",
        Resultado: "undefined"
    },
    {
        Caso: "let",
        Resultado: "Error"
    },
    {
        Caso: "const",
        Resultado: "Error"
    }
]);