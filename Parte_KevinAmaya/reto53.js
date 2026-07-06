let carrito = [];

carrito.push("Laptop");
carrito.push("Mouse");
carrito.push("Teclado");
carrito.push("Monitor");

carrito.unshift("USB");

const eliminado = carrito.pop();

carrito.splice(2, 1, "Audífonos");

const copia = carrito.slice(1, 4);

console.log("Carrito:", carrito);

console.log("Copia:", copia);

console.log("Eliminado:", eliminado);

console.log("Incluye Mouse:", carrito.includes("Mouse"));

console.log("Total productos:", carrito.length);