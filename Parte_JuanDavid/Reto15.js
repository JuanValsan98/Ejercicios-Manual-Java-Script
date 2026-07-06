/*
    Reto: Biblioteca de conversiones
    Autor: Juan David Valencia Carrillo
    
*/


function celsiusAFahrenheit(celsius) {

    if (!Number.isFinite(celsius)) {
        return "Valor inválido";
    }

    return (celsius * 9 / 5) + 32;
}


function kilometrosAMillas(kilometros) {

    if (!Number.isFinite(kilometros)) {
        return "Valor inválido";
    }

    return kilometros * 0.621371;
}


function pesosADolares(pesos, tasaCambio = 4000) {

    if (!Number.isFinite(pesos) || !Number.isFinite(tasaCambio)) {
        return "Valor inválido";
    }

    return pesos / tasaCambio;
}


const formatearResultado = (valor, unidad) => {

    if (!Number.isFinite(valor)) {
        return valor;
    }

    return valor.toFixed(2) + " " + unidad;
};


// Pruebas


console.log("====== BIBLIOTECA DE CONVERSIONES ======");


console.log(formatearResultado(celsiusAFahrenheit(25), "°F"));


console.log(formatearResultado(celsiusAFahrenheit(0), "°F"));


console.log(formatearResultado(kilometrosAMillas(10), "millas"));


console.log(formatearResultado(kilometrosAMillas(50), "millas"));


console.log(formatearResultado(pesosADolares(800000), "USD"));


console.log(formatearResultado(pesosADolares(2000000), "USD"));

// Prueba de dato inválido
console.log(celsiusAFahrenheit("Hola"));