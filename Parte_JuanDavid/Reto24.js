
// 1. Definir pedidos
const pedidos = [
    {
        id: 101,
        total: 250,
        pagado: true,
        direccion: "Calle 10 #25-30",
        productos: 4
    },
    {
        id: 102,
        total: 0,
        pagado: false,
        direccion: "Carrera 15 #12-20",
        productos: 2
    },
    {
        id: 103,
        total: 850,
        pagado: true,
        direccion: "Avenida 30 #18-50",
        productos: 9
    },
    {
        id: 104,
        total: 150,
        pagado: true,
        direccion: "",
        productos: 1
    },
    {
        id: 105,
        total: 600,
        pagado: true,
        direccion: "Calle 50 #45-18",
        productos: 6
    }
];


// 2 Verificar direcciones


const direccionesCompletas = pedidos.every(
    pedido => pedido.direccion.trim() !== ""
);


// 3 Detectar pedidos problemáticos


const existenProblemas = pedidos.some(
    pedido => !pedido.pagado || pedido.total === 0
);


// 4 Buscar primer pedido de revisión


const valorRevision = 700;

const pedidoRevision = pedidos.find(
    pedido => pedido.total > valorRevision
);


// 5 Ordenar copia
// Primero por cantidad de productos
// Luego por total


const pedidosOrdenados = [...pedidos].sort((a, b) => {

    if (a.productos !== b.productos) {
        return a.productos - b.productos;
    }

    return a.total - b.total;
});


// 6 Decisión final


let decision;

if (!direccionesCompletas) {
    decision = "RECHAZAR LOTE";
}
else if (existenProblemas || pedidoRevision) {
    decision = "REVISAR LOTE";
}
else {
    decision = "APROBAR LOTE";
}


// Resultados


console.log("====== AUDITORÍA DE PEDIDOS ======\n");

console.log("¿Todos tienen dirección?", direccionesCompletas);

console.log("¿Existen pedidos problemáticos?", existenProblemas);

console.log("\nPrimer pedido para revisión:");

if (pedidoRevision) {
    console.table(pedidoRevision);
} else {
    console.log("No hay pedidos que superen el valor de revisión.");
}

console.log("\nPedidos ordenados:");
console.table(pedidosOrdenados);

console.log("\nDecisión Final:", decision);