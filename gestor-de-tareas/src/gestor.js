//Validación de la tarea
export function esTareaValida(tarea) { 
    return (
        tarea != null &&
        typeof tarea === "object" &&
        !Array.isArray(tarea) &&
        Number.isInteger(tarea.id) &&
        tarea.id > 0 &&
        typeof tarea.titulo === "string" &&
        tarea.titulo.trim() !== "" &&
        typeof tarea.estado === "string" &&
        tarea.estado.trim() !== ""
    );
}
export function validarTareas(tareas){
    if (!Array.isArray(tareas)){
        throw new Error("El parámetro 'tareas' debe ser un Array");
    }
    if (!tareas.every(esTareaValida)){
        throw new Error("Todas las tareas deben ser válidas");
    }
    const identificadores = tareas.map((tarea) => tarea.id);
    if (new Set(identificadores).size !== identificadores.length){
        throw new Error("Los identificadores de las tareas deben ser únicos");
    }
    return true;
}

//RF-01 Agregar Tarea
export function agregarTarea(tareas, titulo){
    if (!titulo || titulo.trim() === ""){
        throw new Error("El título no puede estar vacío");
    }
    const nuevoId = tareas.length > 0
    ? Math.max(...tareas.map(tarea => tarea.id)) + 1 : 1;
    return [...tareas, {
        id: nuevoId,
        titulo: titulo.trim(),
        estado: "pendiente"
    }];}

//RF-02 Listar Tareas
export function listarTareas(tareas){
    return [...tareas];
}

//RF-03 Buscar Tarea por ID
export function buscarTareaPorId(tareas, id){
    const tarea = tareas.find(tarea => tarea.id === id);
    return tarea || null;
}

//RF-04 Actualizar Estado de la Tarea
export function actualizarEstadoTarea(tareas, id, estado){
    const estadosValidos = ["pendiente", "en_progreso", "completada"];

    if (!estadosValidos.includes(estado)) {
        throw new Error("Estado inválido");
    }

    const existeTarea = tareas.some(tarea => tarea.id === id);

    if (!existeTarea) {
        throw new Error("La tarea no existe");
    }
    return tareas.map(tarea => {
        if (tarea.id === id) {
            return { ...tarea, estado };
        }
        return tarea;
    });
}

//RF-05 Eliminar una tarea
export function eliminarTarea(tareas, id){
    const nuevasTareas = tareas.filter(tarea => tarea.id !== id);
    return nuevasTareas;
}

//RF-06 Filtrar tareas por estado
export function filtrarPorEstado(tareas, estado){
    const estadosValidos = ["pendiente", "en_progreso", "completada"];
    if (!estadosValidos.includes(estado)) {
        throw new Error("Estado no permitido");
    }
    const tareasPorEstado = tareas.filter(tarea => tarea.estado === estado);
    return tareasPorEstado;
}

//RF-07 Obtener resumen de las tareas
export function obtenerResumen(tareas){
    return tareas.reduce((resumen, tarea) => {
        if (tarea.estado === "pendiente") {
            resumen.pendiente++;
        } else if (tarea.estado === "en_progreso") {
            resumen.en_progreso++;
        } else if (tarea.estado === "completada") {
            resumen.completada++;
        }

        return resumen;
    }, {
        pendiente: 0,
        en_progreso: 0,
        completada: 0
    });
}

//RF-08 Preguntar si hay tareas pendientes
export function hayTareasPendientes(tareas){
    return tareas.some(tarea => tarea.estado === "pendiente");
}

//RF-09 Preguntar si todas las tareas están completadas
export function estanTodasCompletadas(tareas){
    return tareas.length > 0 && tareas.every(tarea => tarea.estado === "completada");
}

//RF-10 Ordenar las tareas por título
export function ordenarTareasPorTitulo(tareas){
    const tareasOrdenadas = [...tareas].sort((tarea1, tarea2) => tarea1.titulo.localeCompare(tarea2.titulo));
    return tareasOrdenadas;
}

//Rf-11 Obtener los títulos de las tareas
export function obtenerTitulos(tareas){
    return tareas.map(tarea => tarea.titulo);
}