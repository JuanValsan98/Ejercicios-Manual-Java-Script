const configPorDefecto = {
  tema: "claro",
  idioma: "es",
  notificaciones: true,
  sonido: true
};

const preferenciasUsuario = {
  tema: "oscuro",
  sonido: false // valor false intencional
};

// Usamos spread (no ||) para no perder el false
const configFinal = { ...configPorDefecto, ...preferenciasUsuario };

console.log("Claves:", Object.keys(configFinal));
console.log("Valores:", Object.values(configFinal));
console.log("Entradas:", Object.entries(configFinal));

const conocidas = Object.keys(configPorDefecto);
const desconocidas = Object.keys(preferenciasUsuario).filter(
  clave => !conocidas.includes(clave)
);
console.log("Propiedades desconocidas:", desconocidas);

Object.freeze(configFinal);
configFinal.tema = "azul"; // no debe cambiar (modo estricto lo evidencia)
console.log(configFinal.tema);