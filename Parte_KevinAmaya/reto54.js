const dias = [
    "Lunes",
    "Martes",
    "Miércoles",
    "Jueves",
    "Viernes"
];

const agenda = [
    ["Matemáticas", "Libre", "Programación"],
    ["Inglés", "Programación", "Libre"],
    ["Libre", "Bases de Datos", "Inglés"],
    ["Programación", "Libre", "Redes"],
    ["Libre", "Libre", "Proyecto"]
];

// Modificar una actividad

agenda[1][2] = "JavaScript";

// Recorrido

let libres = 0;

for (let i = 0; i < agenda.length; i++) {

    for (let j = 0; j < agenda[i].length; j++) {

        console.log(`${dias[i]} - Franja ${j + 1}: ${agenda[i][j]}`);

        if (agenda[i][j] === "Libre") {

            libres++;

        }

    }

}

// Buscar actividad

let encontrada = false;

for (let i = 0; i < agenda.length; i++) {

    for (let j = 0; j < agenda[i].length; j++) {

        if (agenda[i][j] === "JavaScript") {

            console.log(`Encontrada en ${dias[i]} Franja ${j + 1}`);

            encontrada = true;

        }

    }

}

if (!encontrada) {

    console.log("No encontrada");

}

// Copia profunda

const copiaAgenda = agenda.map(fila => [...fila]);

copiaAgenda[0][0] = "Física";

console.log("Agenda original");

console.table(agenda);

console.log("Copia");

console.table(copiaAgenda);