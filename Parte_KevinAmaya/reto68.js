// ===============================
// RETO 68 - Estilos y Atributos
// ===============================

const titulo = document.querySelector("#titulo");

titulo.classList.add("activo");
titulo.classList.toggle("resaltado");

titulo.style.color = "blue";
titulo.style.fontSize = "30px";
titulo.style.fontWeight = "bold";

titulo.setAttribute("title", "Título Principal");
titulo.setAttribute("data-id", "001");

console.log("Atributo title:", titulo.getAttribute("title"));

titulo.removeAttribute("data-id");