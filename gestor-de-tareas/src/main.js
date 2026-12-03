import {tareas} from "../src/tareas.js";
import {
    validarTareas,
    agregarTarea,
    listarTareas,
    buscarTareaPorId,
    actualizarEstadoTarea,
    eliminarTarea,
    filtrarPorEstado,
    obtenerResumen,
    hayTareasPendientes,
    estanTodasCompletadas,
    ordenarTareasPorTitulo,
    obtenerTitulos,
} from "./gestor.js";

validarTareas(tareas);
console.log("=== GESTOR DE TAREAS ===");
console.log("\n TAREAS REGISTRADAS:");
console.table(tareas.map(({id, titulo, estado}) => ({
    id, titulo, estado })));

// Agregar tarea
const titulo = "Estudiar inglés";
let tareasActuales = agregarTarea(tareas, titulo);

console.log("\n=== AGREGAR TAREA ===");
console.log("Tarea agregada:");
console.table([tareasActuales[tareasActuales.length - 1]]);

// Listar tareas
console.log("\n=== LISTAR TAREAS ===");
console.log("Listado de tareas:");
console.table(listarTareas(tareasActuales).map(({ id, titulo, estado }) => ({
    id, titulo, estado
})));

// Buscar tarea por ID
const idBuscar = tareasActuales[tareasActuales.length - 1].id;
const tareaEncontrada = buscarTareaPorId(tareasActuales, idBuscar);

console.log("\n=== BUSCAR TAREA POR ID ===");
console.log("Tarea encontrada:");
console.table(tareaEncontrada ? [tareaEncontrada] : []);

// Actualizar estado de la tarea
const idActualizar = idBuscar;
tareasActuales = actualizarEstadoTarea(tareasActuales, idActualizar, "en_progreso");

console.log("\n=== ACTUALIZAR ESTADO ===");
console.log("Tarea actualizada:");
console.table(tareasActuales.filter(tarea => tarea.id === idActualizar));

// Eliminar tarea
const idEliminar = idBuscar;
tareasActuales = eliminarTarea(tareasActuales, idEliminar);

console.log("\n=== ELIMINAR TAREA ===");
console.log("Tareas después de eliminar:");
console.table(tareasActuales.map(({ id, titulo, estado }) => ({
    id, titulo, estado
})));

// Filtrar tareas por estado
const estadoBuscar = "pendiente";
const tareasFiltradas = filtrarPorEstado(tareasActuales, estadoBuscar);

console.log("\n=== FILTRAR POR ESTADO ===");
console.log(`Tareas con estado ${estadoBuscar}:`);
console.table(tareasFiltradas.map(({ id, titulo, estado }) => ({
    id, titulo, estado
})));

// Obtener resumen de las tareas
const resumen = obtenerResumen(tareasActuales);

console.log("\n=== RESUMEN DE TAREAS ===");
console.table([resumen]);

// Comprobar si hay tareas pendientes
const hayPendientes = hayTareasPendientes(tareasActuales);

console.log("\n=== HAY TAREAS PENDIENTES ===");
console.log("¿Hay tareas pendientes?", hayPendientes);

// Comprobar si todas las tareas están completadas
const todasCompletadas = estanTodasCompletadas(tareasActuales);

console.log("\n=== TODAS ESTÁN COMPLETADAS ===");
console.log("¿Todas las tareas están completadas?", todasCompletadas);

// Ordenar tareas por título
const tareasOrdenadas = ordenarTareasPorTitulo(tareasActuales);

console.log("\n=== ORDENAR POR TÍTULO ===");
console.table(tareasOrdenadas.map(({ id, titulo, estado }) => ({
    id, titulo, estado
})));

// Obtener títulos de las tareas
const titulos = obtenerTitulos(tareasActuales);

console.log("\n=== OBTENER TÍTULOS ===");
console.table(titulos.map(titulo => ({ titulo })));

//ESCENARIOS DE PRUEBA

// CP-01. Crear una tarea con título válido
const titulo2 = "Estudiar francés";
let tareasPrueba = agregarTarea(tareas, titulo2);

console.log("\nCP-01 Crear tarea:");
console.table([tareasPrueba[tareasPrueba.length - 1]]);

// CP-02. Crear una tarea con título compuesto solo por espacios
console.log("\nCP-02 Título vacío:");

try {
    agregarTarea(tareasPrueba, "   ");
} catch (error) {
    console.log("Error:", error.message);
}

// CP-03. Listar tareas cuando el arreglo está vacío
const listadoVacio = listarTareas([]);

console.log("\nCP-03 Listar arreglo vacío:");
console.table(listadoVacio);

// CP-04. Buscar un ID inexistente
const tareaInexistente = buscarTareaPorId(tareasPrueba, 99);

console.log("\nCP-04 Buscar ID inexistente:");
console.log(tareaInexistente);

// CP-05. Actualizar una tarea existente a completada
const tareasActualizadas = actualizarEstadoTarea(
    tareasPrueba, 1, "completada"
);

console.log("\nCP-05 Actualizar tarea:");
console.table(tareasActualizadas);

// CP-06. Actualizar una tarea usando el estado cancelada
console.log("\nCP-06 Estado inválido:");

try {
    actualizarEstadoTarea(tareasPrueba, 1, "cancelada");
} catch (error) {
    console.log("Error:", error.message);
}

// CP-07. Eliminar una tarea por ID
const tareasEliminadas = eliminarTarea(tareasPrueba, 2);

console.log("\nCP-07 Eliminar tarea:");
console.table(tareasEliminadas);

// CP-08. Filtrar por el estado pendiente
const tareasPendientes = filtrarPorEstado(tareasPrueba, "pendiente");

console.log("\nCP-08 Filtrar pendientes:");
console.table(tareasPendientes);

// CP-09. Contar una tarea en cada estado
const resumen2 = obtenerResumen(tareasPrueba);

console.log("\nCP-09 Resumen:");
console.table([resumen2]);

// CP-10. Consultar existencia de pendientes
const existenPendientes = hayTareasPendientes(tareasPrueba);

console.log("\nCP-10 ¿Hay tareas pendientes?");
console.log(existenPendientes);

// CP-11. Comprobar si todas están completadas con arreglo vacío
const todasCompletadas2 = estanTodasCompletadas([]);

console.log("\nCP-11 ¿Todas están completadas?");
console.log(todasCompletadas2);

// CP-12. Ordenar por título sin modificar el arreglo original
const tareasOrdenadas2 = ordenarTareasPorTitulo(tareasPrueba);

console.log("\nCP-12 Tareas ordenadas:");
console.table(tareasOrdenadas2);

// CP-13. Obtener los títulos de tres tareas
const titulos2 = obtenerTitulos(tareasPrueba);

console.log("\nCP-13 Obtener títulos:");
console.table(titulos2.map(titulo => ({ titulo })));