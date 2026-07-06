"use strict";

/*
    Reto: Carrito de compras dinámico
    Autor: Juan David Valencia Carrillo
    
*/


// Crear un carrito vacío


const carrito = [];

// Agregar cuatro productos
carrito.push("Laptop");
carrito.push("Mouse");
carrito.push("Teclado");
carrito.push("Audífonos");

console.log("Carrito inicial:");
console.log(carrito);


// Insertar producto urgente


// unshift() agrega al inicio del arreglo
carrito.unshift("Memoria USB");

console.log("\nDespués de agregar producto urgente:");
console.log(carrito);


// Eliminar último producto


// pop() elimina el último elemento y lo retorna
const productoEliminado = carrito.pop();

console.log("\nProducto eliminado:");
console.log(productoEliminado);


// Reemplazar un producto


// splice(posición, cantidad, nuevoElemento)
carrito.splice(2, 1, "Monitor");

console.log("\nCarrito después del reemplazo:");
console.log(carrito);


// Crear copia parcial


// slice() crea una copia sin modificar el arreglo original
const copiaCarrito = carrito.slice(1, 4);

console.log("\nCopia parcial:");
console.log(copiaCarrito);


// Buscar un producto


const existeMonitor = carrito.includes("Monitor");

console.log("\n¿Existe Monitor?");
console.log(existeMonitor);


// Resultados finales


console.log("\n===== RESUMEN =====");

console.log("Carrito final:");
console.log(carrito);

console.log("\nCopia del carrito:");
console.log(copiaCarrito);

console.log("\nProducto eliminado:");
console.log(productoEliminado);

console.log("\nTotal de productos:");
console.log(carrito.length);