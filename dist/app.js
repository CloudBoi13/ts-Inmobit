"use strict";
// Calcula la edad a partir de una fecha con formato YYYY-MM-DD.
// El segundo parámetro es opcional: sirve para probar con una "fecha de hoy" fija.
function calcularEdad(fechaNacimiento, hoy = new Date()) {
    // 1. Validar el formato
    if (!/^\d{4}-\d{2}-\d{2}$/.test(fechaNacimiento)) {
        throw new Error(`Formato inválido: "${fechaNacimiento}". Usa YYYY-MM-DD.`);
    }
    // 2. Separar año, mes y día (convertidos a number)
    const [anio, mes, dia] = fechaNacimiento.split("-").map(Number);
    const nacimiento = new Date(anio, mes - 1, dia); // los meses empiezan en 0
    // 3. Validar que la fecha exista (por ejemplo, 2000-02-31 no existe)
    const existe = nacimiento.getFullYear() === anio &&
        nacimiento.getMonth() === mes - 1 &&
        nacimiento.getDate() === dia;
    if (!existe) {
        throw new Error(`La fecha "${fechaNacimiento}" no existe.`);
    }
    if (nacimiento > hoy) {
        throw new Error("La fecha de nacimiento no puede estar en el futuro.");
    }
    // 4. Calcular la edad: restar años y ajustar si aún no cumple años este año
    let edad = hoy.getFullYear() - anio;
    const yaCumplio = hoy.getMonth() > mes - 1 || (hoy.getMonth() === mes - 1 && hoy.getDate() >= dia);
    if (!yaCumplio) {
        edad--;
    }
    return edad;
}
// Clase de ejemplo para Inmobit: un cliente interesado en una propiedad
class Cliente {
    constructor(nombre, fechaNacimiento) {
        this.nombre = nombre;
        this.fechaNacimiento = fechaNacimiento;
    }
    obtenerEdad() {
        return calcularEdad(this.fechaNacimiento);
    }
    // Solo los mayores de 18 años pueden firmar un contrato
    puedeFirmarContrato() {
        return this.obtenerEdad() >= 18;
    }
}
// ---------- Pruebas con fecha de hoy fija (10 de diciembre de 2026) ----------
const hoyFijo = new Date(2026, 11, 10);
const pruebas = [
    ["2000-12-10", 26], // cumple años justo hoy
    ["2000-12-11", 25], // cumple mañana
    ["1990-01-01", 36],
    ["2008-12-10", 18],
    ["2026-12-10", 0], // nació hoy
];
console.log("--- Pruebas de calcularEdad ---");
for (const [fecha, esperado] of pruebas) {
    const resultado = calcularEdad(fecha, hoyFijo);
    const estado = resultado === esperado ? "OK" : "ERROR";
    console.log(`${fecha} -> ${resultado} (esperado ${esperado}) ${estado}`);
}
// Pruebas de errores
for (const fechaMala of ["10/12/2000", "2000-02-31", "2999-01-01"]) {
    try {
        calcularEdad(fechaMala, hoyFijo);
    }
    catch (error) {
        console.log(`Error esperado con "${fechaMala}":`, error.message);
    }
}
// Uso de la clase con la fecha real de hoy
const cliente = new Cliente("Ana López", "1995-06-15");
console.log("\n--- Cliente de Inmobit ---");
console.log(`${cliente.nombre} tiene ${cliente.obtenerEdad()} años.`);
console.log(`¿Puede firmar contrato? ${cliente.puedeFirmarContrato() ? "Sí" : "No"}`);
