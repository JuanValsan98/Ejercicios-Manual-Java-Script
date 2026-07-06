function retirar(saldo, monto) {
  if (typeof monto !== "number" || Number.isNaN(monto)) {
    throw new Error("El monto debe ser un número válido.");
  }
  if (monto <= 0) {
    throw new Error("El monto debe ser positivo.");
  }
  if (monto > saldo) {
    throw new Error("Fondos insuficientes.");
  }
  return saldo - monto;
}

let saldoActual = 100000;
const escenarios = [50000, -100, "abc", 999999];
let exitos = 0;
let fallos = 0;

escenarios.forEach(monto => {
  try {
    saldoActual = retirar(saldoActual, monto);
    console.log(`Retiro exitoso. Nuevo saldo: ${saldoActual}`);
    exitos++;
  } catch (error) {
    console.log(`Error: ${error.message}`);
    fallos++;
  } finally {
    console.log("Operación finalizada.");
  }
});

console.log(`Resumen: ${exitos} éxitos, ${fallos} fallos.`);