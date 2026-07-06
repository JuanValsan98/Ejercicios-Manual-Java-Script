/*
    Reto: Analizador de mensajes
    Autor: Juan David Valencia Carrillo
    
*/


let mensajeOriginal = "  Hola!!   Este mensaje contiene spam y mucho SPAM para probar el sistema.  ";


let mensajeLimpio = mensajeOriginal.trim().replace(/\s+/g, " ");


let longitudOriginal = mensajeOriginal.length;
let longitudLimpia = mensajeLimpio.length;


let contieneSpam = mensajeLimpio.toLowerCase().includes("spam");


let mensajeCensurado = mensajeLimpio.replace(/spam/gi, "****");


let cantidadPalabras = mensajeLimpio.split(" ").length;


let vistaPrevia = mensajeLimpio.slice(0, 30);


let estado = contieneSpam ? "Requiere revisión" : "Aprobado";


console.log("====== ANALIZADOR DE MENSAJES ======");

console.log("Mensaje original:");
console.log(mensajeOriginal);

console.log("\nMensaje limpio:");
console.log(mensajeLimpio);

console.log("\nLongitud original:", longitudOriginal);
console.log("Longitud después de limpiar:", longitudLimpia);

console.log("\n¿Contiene palabras prohibidas?:", contieneSpam);

console.log("\nMensaje censurado:");
console.log(mensajeCensurado);

console.log("\nCantidad de palabras:", cantidadPalabras);

console.log("\n========== RESUMEN ==========");
console.log(`Vista previa: ${vistaPrevia}`);
console.log(`Estado: ${estado}`);
console.log(`Versión censurada: ${mensajeCensurado}`);