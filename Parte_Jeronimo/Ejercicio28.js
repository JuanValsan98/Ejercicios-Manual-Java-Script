const equipoA = ["Laura", "Pedro"];
const equipoB = ["Marta", "Luis"];
const equipoCompleto = [...equipoA, ...equipoB]; // sin mutar originales

function crearPerfil(nombre, rol) {
  return { nombre, rol, activo: true };
}

function registrarHabilidades(nombre, ...habilidades) {
  const sinDuplicados = [...new Set(habilidades)];
  return { nombre, habilidades: sinDuplicados };
}

const perfilLaura = {
  ...crearPerfil("Laura", "Líder"),
  ...registrarHabilidades("Laura", "JS", "JS", "CSS")
};

const copiaEquipo = [...equipoCompleto];
copiaEquipo.push("Nuevo Integrante"); // solo afecta la copia

console.log("Original:", equipoCompleto);
console.log("Copia:", copiaEquipo);
console.log(perfilLaura);