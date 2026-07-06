let exitos = 0;
let fallidos = 0;

function retirar(saldo, monto) {

    if (typeof monto !== "number") {
        throw new Error("El monto debe ser numérico.");
    }

    if (monto <= 0) {
        throw new Error("El monto debe ser positivo.");
    }

    if (monto > saldo) {
        throw new Error("Fondos insuficientes.");
    }

    return saldo - monto;
}

const pruebas = [
    [1000, 300],
    [1000, "100"],
    [1000, -50],
    [1000, 2000]
];

pruebas.forEach(prueba => {

    try {

        const saldo = retirar(prueba[0], prueba[1]);

        console.log("Saldo restante:", saldo);

        exitos++;

    } catch (error) {

        if (error instanceof Error) {
            console.log(error.message);
        }

        fallidos++;

    } finally {

        console.log("Operación finalizada.");

    }

});

console.log("Exitosas:", exitos);
console.log("Fallidas:", fallidos);