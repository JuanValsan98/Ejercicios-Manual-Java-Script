// ===============================
// RETO 69 - Eventos
// ===============================

const boton = document.querySelector("#btnContador");
const contador = document.querySelector("#contador");

let clicks = 0;

boton.addEventListener("click", () => {

    clicks++;

    contador.textContent = `Clicks: ${clicks}`;

});

document.body.addEventListener("click", (evento) => {

    console.log("Elemento seleccionado:", evento.target.tagName);

});