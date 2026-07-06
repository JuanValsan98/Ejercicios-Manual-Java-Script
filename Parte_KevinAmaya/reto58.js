const pedidos = [
    { id: 1, total: 250, pagado: true, direccion: "Calle 10", productos: 3 },
    { id: 2, total: 0, pagado: false, direccion: "Carrera 5", productos: 1 },
    { id: 3, total: 850, pagado: true, direccion: "Avenida 8", productos: 6 },
    { id: 4, total: 450, pagado: true, direccion: "", productos: 2 }
];

const direccionesValidas = pedidos.every(p => p.direccion.trim() !== "");

const pedidosInvalidos = pedidos.some(p => !p.pagado || p.total === 0);

const revisar = pedidos.find(p => p.total > 700);

const ordenados = [...pedidos].sort((a, b) => {
    if (a.productos === b.productos) {
        return b.total - a.total;
    }
    return b.productos - a.productos;
});

let decision;

if (!direccionesValidas) {
    decision = "Rechazar";
} else if (pedidosInvalidos || revisar) {
    decision = "Revisar";
} else {
    decision = "Aprobar";
}

console.log("Direcciones válidas:", direccionesValidas);
console.log("Pedidos inválidos:", pedidosInvalidos);
console.log("Pedido para revisión:", revisar);
console.table(ordenados);
console.log("Decisión:", decision);