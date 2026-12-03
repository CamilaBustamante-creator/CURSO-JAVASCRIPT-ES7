import {gastos} from "../src/datos.js";
import {
    validarGastos,
    calcularTotal,
    calcularPromedio,
    obtenerGastoMayor,
    obtenerGastoMenor,
    calcularTotalesPorCategoria,
    filtrarGastosPorCategoria,
} from "./analizador.js";

validarGastos(gastos);
console.log("=== Análisis de Gastos ===");
console.log("\n GASTOS REGISTRADOS:");
console.table(gastos.map(({id, descripcion, categoria, valor}) => ({
    id, descripcion, categoria, valor: `$${valor.toLocaleString("es-CO")}`
})));
const total = calcularTotal(gastos);
const promedio = calcularPromedio(gastos);
console.log(`\nTotal de gastos: $${total.toLocaleString("es-CO")}`);
console.log(`Promedio de gastos: $${promedio.toLocaleString("es-CO")}`);

// obtener el gasto mayor y menor

const gastoMayor = obtenerGastoMayor(gastos);
const gastoMenor = obtenerGastoMenor(gastos);

console.log("\nGasto mayor:");
console.table([{
  id: gastoMayor.id,
  descripcion: gastoMayor.descripcion,
  categoria: gastoMayor.categoria,
  valor: `$${gastoMayor.valor.toLocaleString("es-CO")}`,
}]);

console.log("\nGasto menor:");
console.table([{
  id: gastoMenor.id,
  descripcion: gastoMenor.descripcion,
  categoria: gastoMenor.categoria,
  valor: `$${gastoMenor.valor.toLocaleString("es-CO")}`,
}]);

// Filtrar gastos por categoría y calcular totales por categoría

const categoria = "Alimentación";
const gastosFiltrados = filtrarGastosPorCategoria(gastos, categoria);
const totalesPorCategoria = calcularTotalesPorCategoria(gastos);

console.log(`\nGastos filtrados por categoría "${categoria}":`);
console.table(gastosFiltrados.map(({id, descripcion, categoria, valor}) => ({
  id,
  descripcion,
  categoria,
  valor: `$${valor.toLocaleString("es-CO")}`
})));

console.log("\nTotales por categoría:");
console.table(Object.entries(totalesPorCategoria).map(([categoria, total]) => ({
  categoria,
  total: `$${total.toLocaleString("es-CO")}`,
})));