const hoy = new Date();

const tareas = [
    { nombre: "Proyecto", fecha: new Date("2026-07-10") },
    { nombre: "Examen", fecha: new Date("2026-07-06") },
    { nombre: "Entrega", fecha: new Date("2026-07-20") }
];

const formato = new Intl.DateTimeFormat("es-CO");

const ordenadas = [...tareas].sort((a, b) => a.fecha - b.fecha);

ordenadas.forEach(tarea => {

    const diferencia = Math.ceil(
        (tarea.fecha.getTime() - hoy.getTime()) /
        (1000 * 60 * 60 * 24)
    );

    let estado;

    if (diferencia < 0) {
        estado = "Vencido";
    } else if (diferencia <= 3) {
        estado = "Urgente";
    } else if (diferencia <= 7) {
        estado = "Próximo";
    } else {
        estado = "Estable";
    }

    console.log(
        `${tarea.nombre} | ${formato.format(tarea.fecha)} | ${diferencia} días | ${estado}`
    );

});