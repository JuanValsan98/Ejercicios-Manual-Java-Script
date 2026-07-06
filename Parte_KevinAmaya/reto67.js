// ===============================
// RETO 67 - Tarjeta de Perfil
// ===============================

const usuario = {
    nombre: "Kevin Amaya",
    rol: "Desarrollador",
    ciudad: "Armenia",
    biografia: "Estudiante de ADSO.",
    foto: "perfil.png",
    habilidades: ["HTML", "CSS", "JavaScript", "SQL"]
};

document.querySelector("#nombre").textContent = usuario.nombre;
document.querySelector("#rol").textContent = usuario.rol;
document.querySelector("#ciudad").textContent = usuario.ciudad;
document.querySelector("#biografia").textContent = usuario.biografia;

const imagen = document.querySelector("#foto");
imagen.src = usuario.foto;
imagen.alt = usuario.nombre;

const lista = document.querySelector("#habilidades");

usuario.habilidades.forEach(habilidad => {
    const elemento = document.createElement("li");
    elemento.textContent = habilidad;
    lista.appendChild(elemento);
});
