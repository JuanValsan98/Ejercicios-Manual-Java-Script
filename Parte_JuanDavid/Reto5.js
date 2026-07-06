/*
    Reto: Calculadora de compra inteligente
    Autor: Juan David Valencia Carrillo
    
*/


let precioUnitario = 50000;
let cantidad = 3;
let porcentajeDescuento = 10;
let porcentajeImpuesto = 19;


let puntosCliente = 120;


let subtotal = precioUnitario * cantidad;
let valorDescuento = subtotal * (porcentajeDescuento / 100);
let baseGravable = subtotal - valorDescuento;
let impuesto = baseGravable * (porcentajeImpuesto / 100);
let total = baseGravable + impuesto;


puntosCliente += 30;


let envioGratis = total >= 150000;


let clientePremium = (puntosCliente >= 100) && (total >= 100000);


console.log("========== RECIBO DE COMPRA ==========");
console.log("Precio unitario: $" + precioUnitario.toFixed(2));
console.log("Cantidad: " + cantidad);
console.log("Subtotal: $" + subtotal.toFixed(2));
console.log("Descuento: $" + valorDescuento.toFixed(2));
console.log("Base gravable: $" + baseGravable.toFixed(2));
console.log("Impuesto: $" + impuesto.toFixed(2));
console.log("Total a pagar: $" + total.toFixed(2));

console.log("\nPuntos del cliente: " + puntosCliente);
console.log("¿Tiene envío gratis?: " + envioGratis);
console.log("¿Es cliente premium?: " + clientePremium);