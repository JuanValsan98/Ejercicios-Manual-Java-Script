// ===============================
// RETO 50 - Generador de Facturas
// ===============================

// Calcular subtotal
function calcularSubtotal(precio, cantidad) {
    return precio * cantidad;
}

// Expresión de función para descuento
const calcularDescuento = function (subtotal, porcentaje = 0) {
    return subtotal * (porcentaje / 100);
};

// Función flecha para impuesto
const calcularImpuesto = (subtotal, porcentaje = 19) => {
    return subtotal * (porcentaje / 100);
};

// Función principal
function generarFactura(producto, precio, cantidad, descuento = 0, impuesto = 19) {

    const subtotal = calcularSubtotal(precio, cantidad);

    const valorDescuento = calcularDescuento(subtotal, descuento);

    const base = subtotal - valorDescuento;

    const valorImpuesto = calcularImpuesto(base, impuesto);

    const total = base + valorImpuesto;

    return {
        producto,
        subtotal,
        descuento: valorDescuento,
        impuesto: valorImpuesto,
        total
    };
}

// Facturas

const factura1 = generarFactura("Teclado", 120000, 2);

const factura2 = generarFactura("Mouse", 80000, 3, 10);

const factura3 = generarFactura("Monitor", 950000, 1, 5, 19);

console.table([factura1, factura2, factura3]);