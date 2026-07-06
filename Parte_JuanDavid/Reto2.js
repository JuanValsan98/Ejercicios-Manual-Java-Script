/*
    Reto: Ficha digital de presentación
    Autor: Juan David Valencia Carrillo
    
*/

// Datos personales
let nombre = "Juan David Valencia Carrillo";
let ciudad = "Colombia";
let programaAcademico = "Desarrollo de Software";
let metaAprendizaje = "Aprender JavaScript para crear aplicaciones web.";


let tecnologias = [
    "JavaScript",
    "HTML",
    "CSS"
];


console.log("========== FICHA DIGITAL DE PRESENTACIÓN ==========");
console.log("¡Hola! Bienvenido a mi ficha de presentación.\n");


console.table({
    Nombre: nombre,
    Ciudad: ciudad,
    Programa: programaAcademico,
    Meta: metaAprendizaje
});


console.log("Tecnologías que me interesa aprender:");
console.table(tecnologias);


console.info("Información: Este programa muestra una ficha digital utilizando diferentes métodos de console.");


console.warn("Advertencia: Recuerda guardar los cambios antes de ejecutar el programa.");

