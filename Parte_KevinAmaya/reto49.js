// ===============================
// RETO 49 - Biblioteca de Conversiones
// Autor: Kevin Amaya
// ===============================

// Validar si un valor es un número válido
function esNumero(valor) {
    return Number.isFinite(valor);
}

// Celsius a Fahrenheit
function celsiusAFahrenheit(celsius) {
    if (!esNumero(celsius)) {
        return "Error: temperatura inválida.";
    }

    return (celsius * 9 / 5) + 32;
}

// Kilómetros a Millas
function kilometrosAMillas(kilometros) {
    if (!esNumero(kilometros)) {
        return "Error: distancia inválida.";
    }

    return kilometros * 0.621371;
}

// Pesos Colombianos a Dólares
function pesosADolares(pesos, tasaCambio = 4000) {
    if (!esNumero(pesos) || !esNumero(tasaCambio)) {
        return "Error: datos inválidos.";
    }

    return pesos / tasaCambio;
}

// Función para mostrar resultados
function formatearResultado(valor, unidad) {
    if (typeof valor === "string") {
        return valor;
    }

    return `${valor.toFixed(2)} ${unidad}`;
}

// ===============================
// PRUEBAS
// ===============================

console.log("===== PRUEBAS =====");

console.log(formatearResultado(celsiusAFahrenheit(30), "°F"));

console.log(formatearResultado(celsiusAFahrenheit(-5), "°F"));

console.log(formatearResultado(kilometrosAMillas(15), "millas"));

console.log(formatearResultado(kilometrosAMillas(100), "millas"));

console.log(formatearResultado(pesosADolares(800000), "USD"));

console.log(formatearResultado(pesosADolares(1200000, 3900), "USD"));

console.log(celsiusAFahrenheit("hola"));