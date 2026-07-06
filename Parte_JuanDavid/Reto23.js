
// 1. Crear movimientos
const movimientos = [
    { fecha: "2026-07-01", tipo: "ingreso", categoria: "Salario", valor: 3500 },
    { fecha: "2026-07-03", tipo: "gasto", categoria: "Comida", valor: 120 },
    { fecha: "2026-07-05", tipo: "gasto", categoria: "Transporte", valor: 80 },
    { fecha: "2026-07-08", tipo: "gasto", categoria: "Entretenimiento", valor: 250 },
    { fecha: "2026-07-10", tipo: "ingreso", categoria: "Freelance", valor: 900 },
    { fecha: "2026-07-12", tipo: "gasto", categoria: "Comida", valor: 160 },
    { fecha: "2026-07-15", tipo: "gasto", categoria: "Servicios", valor: 300 },
    { fecha: "2026-07-20", tipo: "gasto", categoria: "Ropa", valor: 450 }
];


// 2 Calcular ingresos, gastos y balance


const ingresos = movimientos.reduce((total, movimiento) => {
    return movimiento.tipo === "ingreso"
        ? total + movimiento.valor
        : total;
}, 0);

const gastos = movimientos.reduce((total, movimiento) => {
    return movimiento.tipo === "gasto"
        ? total + movimiento.valor
        : total;
}, 0);

const balance = ingresos - gastos;


// 3 Agrupar gastos por categoría


const gastosCategoria = movimientos.reduce((acumulador, movimiento) => {

    if (movimiento.tipo === "gasto") {

        if (!acumulador[movimiento.categoria]) {
            acumulador[movimiento.categoria] = 0;
        }

        acumulador[movimiento.categoria] += movimiento.valor;
    }

    return acumulador;

}, {});


// 4 Buscar primer gasto mayor a un umbral


const umbral = 200;

const gastoGrande = movimientos.find(movimiento =>
    movimiento.tipo === "gasto" &&
    movimiento.valor > umbral
);


// 5 Ordenar copia de mayor a menor


const movimientosOrdenados = [...movimientos].sort(
    (a, b) => b.valor - a.valor
);


// 6 Mostrar tres movimientos más altos


const top3 = movimientosOrdenados.slice(0, 3);


// Mostrar resultados


console.log("====== RESUMEN FINANCIERO ======\n");

console.log("Ingresos:", ingresos);
console.log("Gastos:", gastos);
console.log("Balance:", balance);

console.log("\nGastos por categoría:");
console.table(gastosCategoria);

console.log("\nPrimer gasto superior a", umbral);

if (gastoGrande) {
    console.table(gastoGrande);
} else {
    console.log("No existe un gasto superior al umbral.");
}

console.log("\nTres movimientos con mayor valor:");
console.table(top3);

console.log("\nTodos los movimientos ordenados:");
console.table(movimientosOrdenados);