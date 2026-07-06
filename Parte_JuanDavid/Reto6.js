/*
    Reto: Laboratorio de coerción segura
    Autor: Juan David Valencia Carrillo
    
*/


let numeroTexto = "25";
let otroNumeroTexto = "10";
let cadenaVacia = "";
let valorBooleano = true;
let valorNulo = null;

console.log("=== COERCIÓN IMPLÍCITA ===");


console.log("Resultado de '25' + '10':", numeroTexto + otroNumeroTexto);


console.log("'25' == 25:", numeroTexto == 25);
console.log("'25' === 25:", numeroTexto === 25);

console.log("\n=== CONVERSIÓN EXPLÍCITA ===");


let numero1 = Number(numeroTexto);
let numero2 = Number(otroNumeroTexto);
let textoBooleano = String(valorBooleano);
let booleanoCadena = Boolean(cadenaVacia);


console.log("Suma convertida:", numero1 + numero2);
console.log("Booleano a texto:", textoBooleano);
console.log("Cadena vacía a boolean:", booleanoCadena);

console.log("\n=== COMPARACIONES == Y ===");


console.log("null == undefined:", null == undefined);
console.log("null === undefined:", null === undefined);

console.log("true == 1:", true == 1);
console.log("true === 1:", true === 1);

/*
== compara solo el valor y puede convertir tipos automáticamente.

=== compara el valor y también el tipo de dato.
Por eso es más seguro utilizar === cuando sea posible.
*/

console.log("\n=== VALIDACIÓN CON Number.isFinite() ===");

console.log("'25':", Number.isFinite(Number(numeroTexto)));
console.log("'10':", Number.isFinite(Number(otroNumeroTexto)));
console.log("Cadena vacía:", Number.isFinite(Number(cadenaVacia)));
console.log("null:", Number.isFinite(Number(valorNulo)));
console.log("'Hola':", Number.isFinite(Number("Hola")));

console.log("\n=== TABLA COMPARATIVA ===");

console.table([
    {
        ValorOriginal: numeroTexto,
        TipoOriginal: typeof numeroTexto,
        ValorConvertido: Number(numeroTexto),
        TipoFinal: typeof Number(numeroTexto)
    },
    {
        ValorOriginal: otroNumeroTexto,
        TipoOriginal: typeof otroNumeroTexto,
        ValorConvertido: Number(otroNumeroTexto),
        TipoFinal: typeof Number(otroNumeroTexto)
    },
    {
        ValorOriginal: cadenaVacia,
        TipoOriginal: typeof cadenaVacia,
        ValorConvertido: Boolean(cadenaVacia),
        TipoFinal: typeof Boolean(cadenaVacia)
    },
    {
        ValorOriginal: valorBooleano,
        TipoOriginal: typeof valorBooleano,
        ValorConvertido: String(valorBooleano),
        TipoFinal: typeof String(valorBooleano)
    },
    {
        ValorOriginal: valorNulo,
        TipoOriginal: typeof valorNulo,
        ValorConvertido: Number(valorNulo),
        TipoFinal: typeof Number(valorNulo)
    }
]);