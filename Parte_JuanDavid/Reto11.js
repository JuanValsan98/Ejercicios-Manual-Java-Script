/*
    Reto: Menú de soporte técnico
    Autor: Juan David Valencia Carrillo
    
*/


let opcion = 3;

let area = "";
let prioridad = "";
let tiempo = "";
let validacion = "No requiere";


switch (opcion) {

    case 1:
        area = "Soporte de Hardware";
        prioridad = "Alta";
        tiempo = "2 horas";
        break;

    case 2:
    case 3:
        area = "Soporte de Software";
        prioridad = "Media";
        tiempo = "4 horas";
        break;

    case 4:
        area = "Redes";
        prioridad = "Alta";
        tiempo = "1 hora";
        validacion = "Requiere validación del administrador";
        break;

    case 5:
        area = "Seguridad Informática";
        prioridad = "Alta";
        tiempo = "3 horas";
        break;

    case 6:
        area = "Atención al Cliente";
        prioridad = "Baja";
        tiempo = "24 horas";
        break;

    default:
        console.log("Opción inválida. Seleccione un número entre 1 y 6.");
        break;
}


if (opcion >= 1 && opcion <= 6) {

    console.log("====== FICHA DE RADICACIÓN ======");
    console.log("Opción:", opcion);
    console.log("Área responsable:", area);
    console.log("Prioridad:", prioridad);
    console.log("Tiempo estimado:", tiempo);
    console.log("Validación:", validacion);

}