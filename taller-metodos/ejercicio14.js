//Ejercicio 14. Sistema de análisis de estudiantes
const estudiantes = [
{ nombre: "Carlos", nota: 85 },
{ nombre: "María", nota: 95 },
{ nombre: "Pedro", nota: 55 },
{ nombre: "Laura", nota: 75 },
{ nombre: "Andrés", nota: 45 }
];
function generarRanking(estudiantes){
    const estudiantesAprobados = estudiantes.filter(estudiante => estudiante.nota >= 60);
    const ranking = estudiantesAprobados.map(estudiante => {
        return {
            nombre: estudiante.nombre,
            nota: estudiante.nota
        };
    });
    const rankingOrdenado = ranking.sort((estudianteA, estudianteB) => estudianteB.nota - estudianteA.nota);
    return rankingOrdenado;
}
console.log("===== RANKING DE ESTUDIANTES =====");
console.log(generarRanking(estudiantes));