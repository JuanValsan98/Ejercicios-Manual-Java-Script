const hoy = new Date();

const vencimientos = [
  { tarea: "Pagar servicio", fecha: new Date(2026, 6, 10) },
  { tarea: "Entregar informe", fecha: new Date(2026, 6, 20) },
  { tarea: "Renovar contrato", fecha: new Date(2026, 5, 30) }
];

function calcularDiasRestantes(fecha) {
  const msPorDia = 1000 * 60 * 60 * 24;
  return Math.round((fecha.getTime() - hoy.getTime()) / msPorDia);
}

function clasificar(dias) {
  if (dias < 0) return "Vencida";
  if (dias <= 3) return "Urgente";
  if (dias <= 10) return "Próximo";
  return "Estable";
}

const formatoFecha = new Intl.DateTimeFormat("es-CO", {
  year: "numeric", month: "long", day: "numeric"
});

const reporte = vencimientos
  .map(item => {
    const dias = calcularDiasRestantes(item.fecha);
    return { ...item, dias, estado: clasificar(dias) };
  })
  .sort((a, b) => a.fecha - b.fecha); // copia ordenada, sin tocar el original

reporte.forEach(item => {
  console.log(`${item.tarea} | ${formatoFecha.format(item.fecha)} | Días: ${item.dias} | Estado: ${item.estado}`);
});