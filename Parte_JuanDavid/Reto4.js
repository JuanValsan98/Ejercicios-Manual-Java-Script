/*
    Reto: Control de inventario básico
    Autor: Juan David Valencia Carrillo
    
*/


let codigo = "P001";
let nombre = "Teclado";
let precio = 80000;
let cantidad = 3;
let proveedor; 
let fechaReposicion = null; 
let disponible = true;


let totalInventario = precio * cantidad;

console.log("=== INVENTARIO DEL PRODUCTO ===");
console.log("Total del inventario: $" + totalInventario);


let precioInvalido = Number("abc");
let resultadoNaN = precioInvalido * cantidad;


console.log("\n¿El resultado es NaN?");
console.log(Number.isNaN(resultadoNaN));


console.table([
    {
        Dato: "Código",
        Valor: codigo,
        Tipo: typeof codigo
    },
    {
        Dato: "Nombre",
        Valor: nombre,
        Tipo: typeof nombre
    },
    {
        Dato: "Precio",
        Valor: precio,
        Tipo: typeof precio
    },
    {
        Dato: "Cantidad",
        Valor: cantidad,
        Tipo: typeof cantidad
    },
    {
        Dato: "Proveedor",
        Valor: proveedor,
        Tipo: typeof proveedor
    },
    {
        Dato: "Fecha de reposición",
        Valor: fechaReposicion,
        Tipo: typeof fechaReposicion
    },
    {
        Dato: "Disponible",
        Valor: disponible,
        Tipo: typeof disponible
    }
]);


precioInvalido = 75000;
let nuevoTotal = precioInvalido * cantidad;

console.log("\n=== TOTAL CORREGIDO ===");
console.log("Nuevo total del inventario: $" + nuevoTotal);

