/*
    Reto: Cotizador de envíos
    Autor: Juan David Valencia Carrillo
    
*/


let ciudadDestino = "Bogotá";
let peso = 8; // kilogramos
let tipoEntrega = "Urgente";
let esMiembro = true;


let tarifaBase = 0;
let recargoPeso = 0;
let recargoUrgencia = 0;
let descuento = 0;
let total = 0;


if (peso <= 0) {
    console.log("Error: El peso debe ser mayor que cero.");
} else {

    
    if (ciudadDestino === "Bogotá") {
        tarifaBase = 10000;
    } else {
        tarifaBase = 18000;
    }

   
    total = tarifaBase;

   
    if (peso > 10) {
        recargoPeso = 10000;
    } else if (peso > 5) {
        recargoPeso = 5000;
    }

    total += recargoPeso;

   
    if (tipoEntrega === "Urgente") {
        recargoUrgencia = 8000;
    }

    total += recargoUrgencia;

    
    if (esMiembro && total >= 20000) {
        descuento = total * 0.10;
    }

    total -= descuento;

    
    console.log("====== COTIZACIÓN DE ENVÍO ======");
    console.log("Ciudad destino: " + ciudadDestino);
    console.log("Peso: " + peso + " kg");
    console.log("Tipo de entrega: " + tipoEntrega);
    console.log("Miembro: " + esMiembro);

    console.log("\nTarifa base: $" + tarifaBase);
    console.log("Recargo por peso: $" + recargoPeso);
    console.log("Recargo por urgencia: $" + recargoUrgencia);
    console.log("Descuento: $" + descuento.toFixed(2));

    console.log("------------------------------");
    console.log("TOTAL A PAGAR: $" + total.toFixed(2));
}