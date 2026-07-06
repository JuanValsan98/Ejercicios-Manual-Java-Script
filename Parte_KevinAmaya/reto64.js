const participantes = [
    "Kevin",
    "Laura",
    "Juan",
    "Camila",
    "David"
];

const puntajes = [85, 70, 95, 88, 76];

const indice = Math.floor(Math.random() * participantes.length);

console.log("Ganador:", participantes[indice]);

const numeros = [];

for (let i = 0; i < 10; i++) {

    numeros.push(Math.floor(Math.random() * 100) + 1);

}

console.log(numeros);

const minimo = Math.min(...puntajes);
const maximo = Math.max(...puntajes);

const promedio =
    puntajes.reduce((a, b) => a + b, 0) / puntajes.length;

console.log("Mínimo:", minimo);
console.log("Máximo:", maximo);
console.log("Promedio:", promedio.toFixed(2));
console.log("Diferencia:", maximo - minimo);

const porcentaje = new Intl.NumberFormat("es-CO", {
    style: "percent"
}).format(0.87);

const dinero = new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP"
}).format(250000);

console.log(porcentaje);
console.log(dinero);

console.log(
    numeros.every(numero => numero >= 1 && numero <= 100)
);