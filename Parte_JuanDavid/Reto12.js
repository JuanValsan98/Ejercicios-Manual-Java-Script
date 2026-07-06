/*
    Reto: Panel de estados con ternarios
    Autor: Juan David Valencia Carrillo
    
*/


let bateria = 65;
let conectado = true;
let progreso = 75;


let estadoBateria =
    bateria > 75 ? "Alta" :
    bateria > 50 ? "Media" :
    bateria > 20 ? "Baja" :
    "Crítica";


let estadoConexion = conectado ? "Conectado" : "Desconectado";


let estadoProgreso =
    progreso === 0 ? "No iniciado" :
    progreso === 100 ? "Completado" :
    "En curso";


console.log("====== PANEL DE ESTADOS ======");
console.log("Batería: " + bateria + "%");
console.log("Estado de batería: " + estadoBateria);
console.log("Conexión: " + estadoConexion);
console.log("Progreso: " + progreso + "%");
console.log("Estado del progreso: " + estadoProgreso);