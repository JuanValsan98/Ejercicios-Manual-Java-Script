/*
    Reto: Clasificador de rendimiento académico
    Autor: Juan David Valencia Carrillo
    
*/


function clasificarEstudiante(notaFinal, asistencia, entregas) {

    console.log("\n==============================");
    console.log("Nota:", notaFinal);
    console.log("Asistencia:", asistencia + "%");
    console.log("Entregas:", entregas);

    
    if (notaFinal < 0 || notaFinal > 5 || asistencia < 0 || asistencia > 100 || entregas < 0 || entregas > 5) {
        console.log("Estado: Datos inválidos.");
        return;
    }

    let estado = "";
    let recomendacion = "";

    
    if (notaFinal >= 4.5 && asistencia >= 90 && entregas === 5) {
        estado = "Excelente";
        recomendacion = "¡Felicitaciones! Continúa con ese excelente desempeño.";
    }
    else if (notaFinal >= 3.5) {
        estado = "Aprobado";
        recomendacion = "Buen trabajo. Sigue esforzándote para mejorar.";
    }
    else if (notaFinal >= 2.5) {
        estado = "Recuperación";
        recomendacion = "Necesitas reforzar algunos temas y presentar recuperación.";
    }
    else {
        estado = "Reprobado";
        recomendacion = "Debes estudiar más y mejorar tu rendimiento.";
    }

    console.log("Estado:", estado);
    console.log("Recomendación:", recomendacion);
}



clasificarEstudiante(4.8, 95, 5);   // Excelente

clasificarEstudiante(4.0, 85, 4);   // Aprobado

clasificarEstudiante(3.0, 80, 3);   // Recuperación

clasificarEstudiante(2.0, 70, 2);   // Reprobado

clasificarEstudiante(6.0, 90, 5);   // Datos inválidos