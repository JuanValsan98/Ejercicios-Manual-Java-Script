"use strict";



// Etiquetas de los días
const dias = [
    "Lunes",
    "Martes",
    "Miércoles",
    "Jueves",
    "Viernes"
];

// Franjas horarias
const franjas = [
    "Mañana",
    "Tarde",
    "Noche"
];

// Matriz de actividades (5 días x 3 franjas)
const agenda = [
    ["JavaScript", "Libre", "Inglés"],
    ["Matemáticas", "Programación", "Libre"],
    ["Libre", "Base de Datos", "Gym"],
    ["Redes", "Libre", "Proyecto"],
    ["Libre", "Algoritmos", "Libre"]
];

console.log("===== AGENDA ORIGINAL =====");

// Paso 2
// Modificar una actividad específica validando índices

const diaModificar = 2;      // Miércoles
const franjaModificar = 0;   // Mañana

if (
    diaModificar >= 0 &&
    diaModificar < agenda.length &&
    franjaModificar >= 0 &&
    franjaModificar < agenda[diaModificar].length
) {
    agenda[diaModificar][franjaModificar] = "Física";
}

console.log("\nActividad modificada correctamente.\n");

// Paso 3
// Recorrer toda la matriz

console.log("===== HORARIO COMPLETO =====");

for (let i = 0; i < agenda.length; i++) {

    console.log(`\n${dias[i]}`);

    for (let j = 0; j < agenda[i].length; j++) {

        console.log(`${franjas[j]}: ${agenda[i][j]}`);

    }

}

// Paso 4
// Contar franjas libres

let libres = 0;

for (let fila of agenda) {

    for (let actividad of fila) {

        if (actividad === "Libre") {

            libres++;

        }

    }

}

console.log("\nTotal de franjas libres:", libres);

// Paso 5
// Buscar la primera aparición de una actividad

const actividadBuscada = "Algoritmos";

let encontrada = false;

for (let i = 0; i < agenda.length && !encontrada; i++) {

    for (let j = 0; j < agenda[i].length; j++) {

        if (agenda[i][j] === actividadBuscada) {

            console.log(
                `\n"${actividadBuscada}" se encuentra en ${dias[i]} - ${franjas[j]}`
            );

            encontrada = true;
            break;

        }

    }

}

if (!encontrada) {

    console.log("\nActividad no encontrada.");

}

// Paso 6
// Copia profunda 

const copiaAgenda = agenda.map(fila => [...fila]);

// Modificamos únicamente la copia
copiaAgenda[0][0] = "Descanso";

console.log("\n===== COMPARACIÓN =====");

console.log("Agenda original:");
console.table(agenda);

console.log("Copia modificada:");
console.table(copiaAgenda);

// Resumen por día 

console.log("\n===== RESUMEN DE ESPACIOS LIBRES =====");

for (let i = 0; i < agenda.length; i++) {

    let contador = 0;

    for (let actividad of agenda[i]) {

        if (actividad === "Libre") {

            contador++;

        }

    }

    console.log(`${dias[i]}: ${contador} espacio(s) libre(s)`);

}