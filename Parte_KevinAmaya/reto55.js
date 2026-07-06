const productos = [
    { nombre: "Laptop", precio: 3000, categoria: "Tecnología", descuento: 20, activo: true },
    { nombre: "Mouse", precio: 80, categoria: "Tecnología", descuento: 10, activo: true },
    { nombre: "Silla", precio: 500, categoria: "Hogar", descuento: 15, activo: true },
    { nombre: "Mesa", precio: 900, categoria: "Hogar", descuento: 25, activo: false },
    { nombre: "Monitor", precio: 1200, categoria: "Tecnología", descuento: 30, activo: true }
];

const ofertas = productos
    .filter(producto => producto.activo && producto.descuento >= 15)
    .map(producto => ({
        ...producto,
        precioFinal: producto.precio * (1 - producto.descuento / 100),
        etiqueta: `${producto.nombre} - $${(producto.precio * (1 - producto.descuento / 100)).toFixed(2)}`
    }))
    .sort((a, b) => a.precioFinal - b.precioFinal);

ofertas.forEach(producto => console.log(producto.etiqueta));

console.log("Productos originales:", productos.length);
console.log("Productos en oferta:", ofertas.length);