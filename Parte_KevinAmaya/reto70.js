// ===============================
// RETO 70 - Formulario
// ===============================

const formulario = document.querySelector("#formulario");

formulario.addEventListener("submit", (evento) => {

    evento.preventDefault();

    const nombre = document.querySelector("#nombre").value.trim();
    const correo = document.querySelector("#correo").value.trim();

    if (nombre === "" || correo === "") {

        alert("Debe completar todos los campos.");

        return;

    }

    if (!correo.includes("@")) {

        alert("Correo inválido.");

        return;

    }

    alert("Formulario enviado correctamente.");

    formulario.reset();

});