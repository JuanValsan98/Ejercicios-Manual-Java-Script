// ===============================
// RETO 72 - LocalStorage
// ===============================

let tareas = JSON.parse(localStorage.getItem("tareas")) || [];

function guardarTareas() {

    localStorage.setItem("tareas", JSON.stringify(tareas));

}

function agregarTarea(nombre) {

    tareas.push(nombre);

    guardarTareas();

}

function mostrarTareas() {

    console.clear();

    console.log("===== LISTA DE TAREAS =====");

    tareas.forEach((tarea, indice) => {

        console.log(`${indice + 1}. ${tarea}`);

    });

}

agregarTarea("Estudiar JavaScript");
agregarTarea("Realizar el proyecto");
agregarTarea("Entregar la actividad");

mostrarTareas();