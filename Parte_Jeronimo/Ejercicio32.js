const registros = [
  { nombre: "Ana", correo: "ana@mail.com", edad: 25 },
  { nombre: "", correo: "correo-invalido", edad: 30 },
  { nombre: "Luis", correo: "luis@mail.com", edad: -5 },
  { nombre: "Marta", correo: "marta@mail.com", edad: 40 }
];

function validarRegistro(registro) {
  if (!registro.nombre) throw new Error("Nombre vacío.");
  if (!registro.correo.includes("@")) throw new Error("Correo inválido.");
  if (registro.edad < 0) throw new Error("Edad inválida.");
  return true;
}

const validos = [];
const errores = [];

registros.forEach((registro, indice) => {
  try {
    validarRegistro(registro);
    validos.push(registro);
  } catch (error) {
    errores.push({ indice, dato: registro, motivo: error.message });
  }
});

const porcentajeExito = (validos.length / registros.length) * 100;

console.log("Válidos:", validos);
console.log("Errores:", errores);
console.log(`Porcentaje de éxito: ${porcentajeExito}%`);