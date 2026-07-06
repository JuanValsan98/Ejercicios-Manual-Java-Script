const registros = [
    {
        nombre: "Kevin",
        correo: "kevin@gmail.com",
        edad: 18
    },
    {
        nombre: "",
        correo: "juan@gmail.com",
        edad: 20
    },
    {
        nombre: "Laura",
        correo: "correo",
        edad: 19
    },
    {
        nombre: "Camila",
        correo: "camila@gmail.com",
        edad: -5
    },
    {
        nombre: "David",
        correo: "david@gmail.com",
        edad: 25
    }
];

function validarRegistro(registro) {

    if (!registro.nombre) {
        throw new Error("Nombre vacío.");
    }

    if (!registro.correo.includes("@")) {
        throw new Error("Correo inválido.");
    }

    if (registro.edad <= 0) {
        throw new Error("Edad inválida.");
    }

}

const validos = [];
const errores = [];

registros.forEach((registro, indice) => {

    try {

        validarRegistro(registro);

        validos.push(registro);

    } catch (error) {

        errores.push({
            indice,
            registro,
            mensaje: error.message
        });

    }

});

console.log("Registros válidos");
console.table(validos);

console.log("Errores");
console.table(errores);

console.log(
    `Porcentaje de éxito: ${((validos.length / registros.length) * 100).toFixed(2)}%`
);