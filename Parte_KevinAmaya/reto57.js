const movimientos = [
    { fecha: "2026-07-01", tipo: "Ingreso", categoria: "Salario", valor: 2500 },
    { fecha: "2026-07-02", tipo: "Gasto", categoria: "Comida", valor: 300 },
    { fecha: "2026-07-03", tipo: "Gasto", categoria: "Transporte", valor: 120 },
    { fecha: "2026-07-04", tipo: "Ingreso", categoria: "Extra", valor: 500 },
    { fecha: "2026-07-05", tipo: "Gasto", categoria: "Servicios", valor: 450 }
];

const ingresos = movimientos.reduce((total, mov) => mov.tipo === "Ingreso" ? total + mov.valor : total, 0);

const gastos = movimientos.reduce((total, mov) => mov.tipo === "Gasto" ? total + mov.valor : total, 0);

const balance = ingresos - gastos;

const categorias = movimientos.reduce((obj, mov) => {
    if (mov.tipo === "Gasto") {
        obj[mov.categoria] = (obj[mov.categoria] || 0) + mov.valor;
    }
    return obj;
}, {});

const gastoMayor = movimientos.find(m => m.tipo === "Gasto" && m.valor > 200);

const ordenados = [...movimientos].sort((a, b) => b.valor - a.valor);

console.log("Ingresos:", ingresos);
console.log("Gastos:", gastos);
console.log("Balance:", balance);
console.log(categorias);
console.log(gastoMayor);
console.table(ordenados.slice(0, 3));