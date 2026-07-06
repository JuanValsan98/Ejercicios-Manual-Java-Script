"use strict";

const configuracionBase = {
    modoOscuro: false,
    idioma: "es",
    notificaciones: true,
    sonido: true
};

const preferenciasUsuario = {
    modoOscuro: true,
    sonido: false,
    color: "Azul"
};

const configuracionFinal = {
    ...configuracionBase,
    ...preferenciasUsuario
};

console.log("Claves");
console.log(Object.keys(configuracionFinal));

console.log("Valores");
console.log(Object.values(configuracionFinal));

console.log("Entradas");
console.log(Object.entries(configuracionFinal));

for (const propiedad in preferenciasUsuario) {

    if (!(propiedad in configuracionBase)) {

        console.log("Propiedad desconocida:", propiedad);

    }

}

Object.freeze(configuracionFinal);

try {

    configuracionFinal.idioma = "en";

} catch (error) {

    console.log(error.message);

}

console.log(configuracionFinal);