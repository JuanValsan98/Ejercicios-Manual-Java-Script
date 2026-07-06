const respuesta = {
    id: 101,
    nombre: "Kevin",
    contacto: {
        correo: "kevin@email.com"
    },
    ubicacion: {
        ciudad: "Armenia",
        pais: "Colombia"
    },
    roles: ["Administrador", "Cliente"],
    metadatos: {
        fechaRegistro: "2026-07-01",
        activo: true
    }
};

// Desestructuración
const {
    id: usuarioId,
    nombre,
    contacto: { correo, telefono = "No registrado" },
    ubicacion: { ciudad },
    metadatos,
    ...datosRestantes
} = respuesta;

// Nuevo objeto
const usuarioInterfaz = {
    usuarioId,
    nombre,
    correo,
    telefono,
    ciudad,
    roles: respuesta.roles
};

console.log(usuarioInterfaz);
console.log("Metadatos:", metadatos);
console.log("Resto:", datosRestantes);