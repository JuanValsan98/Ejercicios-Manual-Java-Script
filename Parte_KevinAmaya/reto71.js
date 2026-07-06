// ===============================
// RETO 71 - Temporizador
// ===============================

const reloj = document.querySelector("#reloj");

let segundos = 0;

const intervalo = setInterval(() => {

    segundos++;

    reloj.textContent = `${segundos} segundos`;

    if (segundos >= 60) {

        clearInterval(intervalo);

        alert("Tiempo finalizado.");

    }

}, 1000);