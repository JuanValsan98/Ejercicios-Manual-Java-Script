/*
    Reto: Juego de intentos controlados
    Autor: Juan David Valencia Carrillo
    
*/


let numeroSecreto = 15;


let intentos = [8, -2, 12, 20, 15];


let indice = 0;
let intentosValidos = 0;
let intentosInvalidos = 0;
let maxIntentos = 5;

console.log("====== JUEGO DE INTENTOS (WHILE) ======");


while (indice < intentos.length && intentosValidos < maxIntentos) {

    let intento = intentos[indice];
    indice++;

    
    if (intento < 1 || intento > 20) {
        console.log("Intento inválido:", intento);
        intentosInvalidos++;
        continue;
    }

    intentosValidos++;

    console.log("\nIntento:", intento);

    if (intento < numeroSecreto) {
        console.log("El número secreto es mayor.");
    } else if (intento > numeroSecreto) {
        console.log("El número secreto es menor.");
    } else {
        console.log("¡Correcto! Adivinaste el número.");
        break;
    }
}


console.log("\n====== RESULTADOS ======");
console.log("Intentos válidos:", intentosValidos);
console.log("Intentos inválidos:", intentosInvalidos);




// Segunda versión con do...while


console.log("\n====== JUEGO DE INTENTOS (DO...WHILE) ======");

let posicion = 0;

do {

    let intento = intentos[posicion];

    console.log("Procesando intento:", intento);

    posicion++;

} while (posicion < 2);

// Comparación entre ciclos
console.log("\nComparación:");
console.log("El ciclo while verifica la condición antes de ejecutarse.");
console.log("El ciclo do...while ejecuta el bloque al menos una vez.");