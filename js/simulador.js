// =========================
// DECLARACIÓN DE VARIABLES
// =========================

const MESES = 1; // simulamos un mes
let ingresos = 0;
let gastos = [];
let totalGastos = 0;
let balance = 0;


// =========================
// FUNCIÓN 1 - ENTRADA DATOS
// =========================

function solicitarIngresos() {
    ingresos = parseFloat(prompt("Ingrese su ingreso mensual:"));
    
    while (isNaN(ingresos) || ingresos <= 0) {
        ingresos = parseFloat(prompt("Dato inválido.\nIngrese un ingreso válido mayor a 0:"));
    }

    console.log("Ingreso registrado: $" + ingresos);
}


// =========================
// FUNCIÓN 2 - CARGAR GASTOS
// =========================

function cargarGastos() {
    let continuar = true;

    while (continuar) {
        let gasto = parseFloat(prompt("Ingrese un gasto (o 0 para terminar):"));

        if (gasto > 0) {
            gastos.push(gasto);
            console.log("Gasto agregado: $" + gasto);
        } else if (gasto === 0) {
            continuar = false;
        } else {
            alert("Ingrese un valor válido.");
        }
    }
}


// =========================
// FUNCIÓN 3 - PROCESAMIENTO
// =========================

function calcularBalance() {
    totalGastos = 0;

    for (let i = 0; i < gastos.length; i++) {
        totalGastos += gastos[i];
    }

    balance = ingresos - totalGastos;

    console.log("Total gastos: $" + totalGastos);
    console.log("Balance final: $" + balance);
}


// =========================
// FUNCIÓN 4 - RESULTADO
// =========================

function mostrarResultado() {
    let mensaje = "Resumen del mes:\n\n";
    mensaje += "Ingresos: $" + ingresos + "\n";
    mensaje += "Gastos: $" + totalGastos + "\n";
    mensaje += "Balance: $" + balance + "\n\n";

    if (balance > 0) {
        mensaje += "Excelente! Tienes superávit.";
    } else if (balance === 0) {
        mensaje += "Estás en equilibrio financiero.";
    } else {
        mensaje += "Estás en déficit. Deberías reducir gastos.";
    }

    alert(mensaje);
}


// =========================
// FUNCIÓN 5 - SIMULACIÓN
// =========================

function simularAjuste() {
    let deseaSimular = confirm("¿Desea simular una reducción del 10% en gastos?");

    if (deseaSimular) {
        let gastosReducidos = totalGastos * 0.9;
        let nuevoBalance = ingresos - gastosReducidos;

        alert(
            "Simulación con reducción del 10%:\n\n" +
            "Nuevo total de gastos: $" + gastosReducidos + "\n" +
            "Nuevo balance: $" + nuevoBalance
        );
    }
}


// =========================
// LLAMADA A FUNCIONES
// =========================

solicitarIngresos();
cargarGastos();
calcularBalance();
mostrarResultado();
simularAjuste();

console.log("Simulador finalizado.");