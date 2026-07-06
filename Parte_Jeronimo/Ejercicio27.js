const respuesta = {
  usuario: { id: 101, nombre: "Ana Torres", correo: "ana@mail.com" },
  contacto: {},
  ubicacion: { ciudad: "Armenia", pais: "Colombia" },
  roles: ["admin", "editor"],
  metadatos: { creado: "2026-01-01", version: 3 }
};

const {
  usuario: { id: usuarioId, nombre, correo },
  ubicacion: { ciudad },
  contacto: { telefono = "No registrado" },
  ...resto
} = respuesta;

const objetoInterfaz = { usuarioId, nombre, correo, ciudad, telefono };

console.log(objetoInterfaz);
console.log("Resto (no usado en interfaz):", resto);