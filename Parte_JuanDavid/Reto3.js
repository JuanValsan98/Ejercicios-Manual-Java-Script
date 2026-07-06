/*
    Reto: Perfil de usuario tipado
    Autor: Juan David Valencia Carrillo
    
*/


const identificador = 1001;
const nombreCompleto = "Juan David Valencia Carrillo";
const fechaRegistro = "04/07/2026";


let puntosAcumulados = 150;
let estadoActivo = true;
let ultimoAcceso = "03/07/2026";


let correo = undefined;
const claveInterna = Symbol("claveUsuario");

puntosAcumulados = 200;
ultimoAcceso = "04/07/2026";


console.log("=== PERFIL DEL USUARIO ===");

console.log("Identificador:", identificador);
console.log("Tipo:", typeof identificador);

console.log("Nombre completo:", nombreCompleto);
console.log("Tipo:", typeof nombreCompleto);

console.log("Fecha de registro:", fechaRegistro);
console.log("Tipo:", typeof fechaRegistro);

console.log("Puntos acumulados:", puntosAcumulados);
console.log("Tipo:", typeof puntosAcumulados);

console.log("Estado activo:", estadoActivo);
console.log("Tipo:", typeof estadoActivo);

console.log("Último acceso:", ultimoAcceso);
console.log("Tipo:", typeof ultimoAcceso);

console.log("Correo:", correo);
console.log("Tipo:", typeof correo);

console.log("Clave interna:", claveInterna.toString());
console.log("Tipo:", typeof claveInterna);




console.log("\n=== RESUMEN FINAL ===");
console.log("Usuario:", nombreCompleto);
console.log("ID:", identificador);
console.log("Puntos:", puntosAcumulados);
console.log("Estado activo:", estadoActivo);
console.log("Último acceso:", ultimoAcceso);