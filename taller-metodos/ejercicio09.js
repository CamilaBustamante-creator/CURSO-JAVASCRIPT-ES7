//Ejercicio 9. Ordenar calificaciones
const calificaciones = [85, 60, 95, 70, 100, 45, 80];
function  ordenarAscendente(calificaciones){
    const calificacionesAscendente = calificaciones.sort((calificacion1, calificacion2) => calificacion1 - calificacion2);
    return calificacionesAscendente;
}
function  ordenarDescendente(calificaciones){
    const calificacionesDescendente = calificaciones.sort((calificacion1, calificacion2) => calificacion2 - calificacion1);
    return calificacionesDescendente;
}
console.log("Calificaciones ordenadas ascendentemente");
console.log(ordenarAscendente(calificaciones));
console.log("Calificaciones ordenadas descendentemente");
console.log(ordenarDescendente(calificaciones));