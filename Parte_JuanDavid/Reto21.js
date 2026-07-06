"use strict";



// Paso 1
// Array de objetos con la información de los productos

const productos = [
    {
        nombre: "Laptop",
        precio: 3500,
        categoria: "Tecnología",
        descuento: 20,
        activo: true
    },
    {
        nombre: "Mouse",
        precio: 120,
        categoria: "Tecnología",
        descuento: 10,
        activo: true
    },
    {
        nombre: "Silla Gamer",
        precio: 950,
        categoria: "Muebles",
        descuento: 15,
        activo: true
    },
    {
        nombre: "Escritorio",
        precio: 800,
        categoria: "Muebles",
        descuento: 25,
        activo: false
    },
    {
        nombre: "Audífonos",
        precio: 250,
        categoria: "Tecnología",
        descuento: 30,
        activo: true
    }
];

// Paso 2
// Filtrar solo productos activos con descuento >= 15%

const ofertas = productos.filter(producto =>
    producto.activo && producto.descuento >= 15
);

// Paso 3
// Crear un nuevo objeto con precio final y etiqueta

const ofertasTransformadas = ofertas.map(producto => {

    const precioFinal = producto.precio * (1 - producto.descuento / 100);

    return {
        ...producto,
        precioFinal: Number(precioFinal.toFixed(2)),
        etiqueta: "🔥 Oferta Especial"
    };

});

// Paso 4
// Ordenar por precio final sin modificar el array anterior

const ofertasOrdenadas = [...ofertasTransformadas].sort(
    (a, b) => a.precioFinal - b.precioFinal
);

// Paso 5
// Imprimir únicamente las etiquetas usando forEach

console.log("===== ETIQUETAS =====");

ofertasOrdenadas.forEach(producto => {

    console.log(
        `${producto.etiqueta} ${producto.nombre} - $${producto.precioFinal}`
    );

});

// Paso 6
// Comparar tamaños

console.log("\n===== RESUMEN =====");

console.log("Productos originales:", productos.length);
console.log("Productos filtrados:", ofertas.length);
console.log("Productos transformados:", ofertasTransformadas.length);

// Mostrar el resultado final

console.log("\n===== OFERTAS ORDENADAS =====");
console.table(ofertasOrdenadas);

// Verificar que el arreglo original no cambió

console.log("\n===== PRODUCTOS ORIGINALES =====");
console.table(productos);