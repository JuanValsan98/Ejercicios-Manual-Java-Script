/*
    Reto: Planificador de ahorro
    Autor: Juan David Valencia Carrillo
    
*/


let ahorroInicial = 500000;
let aporteMensual = 100000;
let tasaRendimiento = 0.02; // 2% mensual
let meta = 2000000;


let saldo = ahorroInicial;
let totalAportado = ahorroInicial;
let totalRendimiento = 0;
let mesMeta = 0;

console.log("====== PLANIFICADOR DE AHORRO ======");

for (let mes = 1; mes <= 12; mes++) {

    
    saldo += aporteMensual;
    totalAportado += aporteMensual;

    
    let rendimiento = saldo * tasaRendimiento;

    saldo += rendimiento;
    totalRendimiento += rendimiento;

    
    console.log("---------------------------");
    console.log("Mes:", mes);
    console.log("Aporte: $" + aporteMensual.toFixed(2));
    console.log("Rendimiento: $" + rendimiento.toFixed(2));
    console.log("Saldo acumulado: $" + saldo.toFixed(2));

    
    if (mesMeta === 0 && saldo >= meta) {
        mesMeta = mes;
    }
}


console.log("\n====== RESUMEN ======");

console.log("Total aportado: $" + totalAportado.toFixed(2));
console.log("Total rendimiento: $" + totalRendimiento.toFixed(2));
console.log("Saldo final: $" + saldo.toFixed(2));

if (mesMeta > 0) {
    console.log("La meta se alcanzó en el mes:", mesMeta);
} else {
    console.log("La meta no se alcanzó en los 12 meses.");
}