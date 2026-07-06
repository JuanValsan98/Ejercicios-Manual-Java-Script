"use strict";



// Paso 1
// Arreglo de estudiantes

const estudiantes = [
    {
        nombre: "Juan",
        nota: 4.5,
        asistencia: 95,
        pendientes: 0
    },
    {
        nombre: "Laura",
        nota: 2.8,
        asistencia: 75,
        pendientes: 2
    },
    {
        nombre: "Carlos",
        nota: 3.1,
        asistencia: 60,
        pendientes: 3
    },
    {
        nombre: "Sofía",
        nota: 4.8,
        asistencia: 98,
        pendientes: 0
    },
    {
        nombre: "Andrés",
        nota: 2.5,
        asistencia: 82,
        pendientes: 1
    }
];

/*
Función que determina si un estudiante
está en riesgo.

Se consideran tres indicadores:

- Nota menor a 3.0
- Asistencia menor al 80%
- Dos o más trabajos pendientes

Si presenta dos o más señales,
se considera estudiante en riesgo.
*/

function estaEnRiesgo(estudiante) {

    let señales = 0;

    if (estudiante.nota < 3.0) señales++;

    if (estudiante.asistencia < 80) señales++;

    if (estudiante.pendientes >= 2) señales++;

    return señales >= 2;

}

// Paso 2
// Filtrar estudiantes en riesgo

const estudiantesEnRiesgo = estudiantes.filter(estaEnRiesgo);

// Paso 3
// Crear un nuevo arreglo transformado

const panelRiesgo = estudiantesEnRiesgo.map(estudiante => {

    let nivel;

    if (estudiante.nota < 2.5) {
        nivel = "Alto";
    } else {
        nivel = "Medio";
    }

    return {
        nombre: estudiante.nombre,
        nivel: nivel,
        mensaje: `Hola ${estudiante.nombre}, es importante mejorar tu rendimiento académico.`
    };

});

// Paso 4
// Mostrar una alerta por cada estudiante

console.log("===== ALERTAS =====");

panelRiesgo.forEach(estudiante => {

    console.log(`${estudiante.nombre}`);
    console.log(`Nivel: ${estudiante.nivel}`);
    console.log(estudiante.mensaje);
    console.log("---------------------------");

});

// Paso 5
// Calcular estudiantes fuera del grupo de riesgo

const fueraDeRiesgo = estudiantes.length - estudiantesEnRiesgo.length;

console.log("\n===== RESUMEN =====");

console.log("Total estudiantes:", estudiantes.length);
console.log("En riesgo:", estudiantesEnRiesgo.length);
console.log("Fuera de riesgo:", fueraDeRiesgo);

// Mostrar tablas

console.log("\n===== ESTUDIANTES ORIGINALES =====");
console.table(estudiantes);

console.log("\n===== PANEL DE RIESGO =====");
console.table(panelRiesgo);

/*

Por qué se eligio cada metodo?


filter():
Se utilizo para seleccionar unicamente
los estudiantes en riesgo.

map():
Se utilizo para crear un nuevo arreglo
con nivel y mensaje sin modificar
los datos originales.

forEach():
Se utilizo unicamente para imprimir
las alertas de cada estudiante.
*/