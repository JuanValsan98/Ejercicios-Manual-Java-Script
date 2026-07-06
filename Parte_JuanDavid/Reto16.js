/*
    Reto: Generador de facturas modular
    Autor: Juan David Valencia Carrillo
    
*/


// Función declarada
// Calcula el subtotal


function calcularSubtotal(precio, cantidad) {

    return precio * cantidad;

}


// Expresión de función
// Calcula el descuento


const calcularDescuento = function (subtotal, porcentaje = 10) {

    return subtotal * (porcentaje / 100);

};


// Función flecha
// Calcula el impuesto


const calcularImpuesto = (base, porcentaje = 19) => {

    return base * (porcentaje / 100);

};


// Función principal


function generarFactura(producto, precio, cantidad, descuento = 10, impuesto = 19) {

    const subtotal = calcularSubtotal(precio, cantidad);

    const valorDescuento = calcularDescuento(subtotal, descuento);

    const baseGravable = subtotal - valorDescuento;

    const valorImpuesto = calcularImpuesto(baseGravable, impuesto);

    const total = baseGravable + valorImpuesto;

    return {

        producto,
        subtotal: subtotal.toFixed(2),
        descuento: valorDescuento.toFixed(2),
        impuesto: valorImpuesto.toFixed(2),
        total: total.toFixed(2)

    };

}


// Facturas de prueba


const factura1 = generarFactura("Teclado", 80000, 2);

const factura2 = generarFactura("Mouse", 50000, 3, 15);

const factura3 = generarFactura("Monitor", 700000, 1, 5, 19);


// Mostrar resultados


console.log("====== FACTURAS GENERADAS ======");

console.table([

    factura1,
    factura2,
    factura3

]);