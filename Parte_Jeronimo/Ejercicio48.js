function validarCupo(reserva) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (reserva.cupos > 0) resolve({ ...reserva, cupoValidado: true });
      else reject(new Error("No hay cupo disponible."));
    }, 500);
  });
}

function registrarPago(reserva) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (reserva.pago > 0) resolve({ ...reserva, pagoRegistrado: true });
      else reject(new Error("Pago inválido."));
    }, 500);
  });
}

function emitirConfirmacion(reserva) {
  return new Promise(resolve => {
    setTimeout(() => resolve({ ...reserva, confirmado: true }), 500);
  });
}

function procesarReserva(reserva) {
  console.log("Procesando...");

  return validarCupo(reserva)
    .then(registrarPago)
    .then(emitirConfirmacion)
    .then(resultado => {
      console.log("Reserva confirmada:", resultado);
      return resultado;
    })
    .catch(error => {
      console.log("Error en la reserva:", error.message);
    })
    .finally(() => {
      console.log("Proceso finalizado");
    });
}

procesarReserva({ cupos: 2, pago: 50000 });
procesarReserva({ cupos: 0, pago: 50000 });