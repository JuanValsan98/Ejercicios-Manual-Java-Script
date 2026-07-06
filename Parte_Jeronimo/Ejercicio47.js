function procesarPedido(pedido, onSuccess, onError) {
  setTimeout(() => {
    if (!pedido.productos || pedido.productos.length === 0) {
      onError(new Error("El pedido no tiene productos."));
      return;
    }
    if (pedido.total <= 0) {
      onError(new Error("El total debe ser positivo."));
      return;
    }
    onSuccess({ mensaje: "Pedido procesado", pedido });
  }, 1000);
}

const pedidos = [
  { productos: ["A"], total: 10000 },
  { productos: [], total: 5000 },
  { productos: ["B"], total: -100 }
];

pedidos.forEach((pedido, indice) => {
  console.time(`pedido-${indice}`);
  procesarPedido(
    pedido,
    resultado => {
      console.timeEnd(`pedido-${indice}`);
      console.log("Éxito:", resultado.mensaje);
    },
    error => {
      console.timeEnd(`pedido-${indice}`);
      console.log("Error:", error.message);
    }
  );
});