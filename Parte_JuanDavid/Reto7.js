/*
    Reto: Generador de credenciales
    Autor: Juan David Valencia Carrillo
    
*/


let nombreCompleto = "   jUaN daVid vAlEnCiA cArRiLLo   ";
let codigo = "1092459337";


nombreCompleto = nombreCompleto.trim();


let partesNombre = nombreCompleto.toLowerCase().split(" ");

let primerNombre =
    partesNombre[0].charAt(0).toUpperCase() + partesNombre[0].slice(1);

let segundoNombre =
    partesNombre[1].charAt(0).toUpperCase() + partesNombre[1].slice(1);

let primerApellido =
    partesNombre[2].charAt(0).toUpperCase() + partesNombre[2].slice(1);

let segundoApellido =
    partesNombre[3].charAt(0).toUpperCase() + partesNombre[3].slice(1);


let nombreNormalizado = `${primerNombre} ${segundoNombre} ${primerApellido} ${segundoApellido}`;


let usuario =
    primerNombre.charAt(0).toLowerCase() +
    primerApellido.toLowerCase() +
    codigo.slice(-4);


let correo = `${usuario}@gmail.com`.toLowerCase();


console.log(`
====================================
        CREDENCIAL ESTUDIANTIL


Nombre : ${nombreNormalizado}
Código : ${codigo}
Usuario: ${usuario}
Correo : ${correo}

====================================
`);