//Ejercicio 3. Filtrar estudiantes aprobados
const notas = [45, 80, 55, 90, 65, 30, 100];
function  obtenerNotasAprobadas(notas){
    const notasAprobadas = notas.filter(nota => nota >= 60);
    return notasAprobadas;
}
console.log(`Notas aprobadas: ${obtenerNotasAprobadas(notas)}`);