const estudiantes = [
    { nombre: "Ana", nota: 2.8, asistencia: 60, pendientes: 3 },
    { nombre: "Luis", nota: 4.5, asistencia: 95, pendientes: 0 },
    { nombre: "Pedro", nota: 3.0, asistencia: 70, pendientes: 2 },
    { nombre: "María", nota: 4.8, asistencia: 98, pendientes: 0 },
    { nombre: "Laura", nota: 2.5, asistencia: 55, pendientes: 4 }
];

function estaEnRiesgo(estudiante) {
    let riesgos = 0;

    if (estudiante.nota < 3) riesgos++;
    if (estudiante.asistencia < 80) riesgos++;
    if (estudiante.pendientes >= 2) riesgos++;

    return riesgos >= 2;
}

const riesgo = estudiantes
    .filter(estaEnRiesgo)
    .map(estudiante => ({
        nombre: estudiante.nombre,
        nivel: "Alto",
        mensaje: `El estudiante ${estudiante.nombre} necesita apoyo académico.`
    }));

riesgo.forEach(estudiante => console.log(estudiante.mensaje));

console.log("En riesgo:", riesgo.length);
console.log("Fuera de riesgo:", estudiantes.length - riesgo.length);