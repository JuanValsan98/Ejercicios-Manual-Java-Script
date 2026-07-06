const participantes = ["Ana", "Luis", "Marta", "Pedro", "Sofía"];

function enteroAleatorio(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

const indiceGanador = enteroAleatorio(0, participantes.length - 1);
console.log("Ganador:", participantes[indiceGanador]);

const puntajes = [];
for (let i = 0; i < 10; i++) {
  puntajes.push(enteroAleatorio(0, 100));
}

const minimo = Math.min(...puntajes);
const maximo = Math.max(...puntajes);
const promedio = puntajes.reduce((acum, val) => acum + val, 0) / puntajes.length;

const formatoPorcentaje = new Intl.NumberFormat("es-CO", { style: "percent" });
const formatoMoneda = new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP" });

console.log("Puntajes:", puntajes);
console.log("Mínimo:", minimo, "Máximo:", maximo, "Promedio:", promedio);
console.log("Diferencia:", maximo - minimo);
console.log("Ejemplo porcentaje:", formatoPorcentaje.format(0.75));
console.log("Ejemplo moneda:", formatoMoneda.format(150000));