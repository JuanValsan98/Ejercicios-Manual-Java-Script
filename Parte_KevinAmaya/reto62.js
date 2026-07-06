const equipoFrontend = ["Kevin", "Laura", "Camila"];
const equipoBackend = ["David", "Juan"];

const equipoCompleto = [...equipoFrontend, ...equipoBackend];

const perfilBase = {
    empresa: "CozyCraft",
    activo: true,
    rol: "Empleado"
};

const perfilKevin = {
    ...perfilBase,
    rol: "Desarrollador Frontend"
};

function registrarHabilidades(nombre, ...habilidades) {

    const habilidadesUnicas = [...new Set(habilidades)];

    return {
        nombre,
        habilidades: habilidadesUnicas
    };

}

const empleado = registrarHabilidades(
    "Kevin",
    "JavaScript",
    "HTML",
    "CSS",
    "JavaScript"
);

const copiaEquipo = [...equipoCompleto];
copiaEquipo.push("María");

console.log(equipoCompleto);
console.log(copiaEquipo);
console.log(perfilKevin);
console.log(empleado);