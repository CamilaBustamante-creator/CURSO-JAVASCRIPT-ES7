//Ejercicio 7. Verificar si todos aprobaron
const estudiantes = [
{ nombre: "Ana", nota: 85 },
{ nombre: "Luis", nota: 70 },
{ nombre: "Pedro", nota: 65 },
{ nombre: "Sofía", nota: 95 }
];
function todosAprobaron(estudiantes){
    const todosAprobados = estudiantes.every(estudiante => estudiante.nota >= 60);
    return todosAprobados;
}
console.log("¿Aprobaron todos los estudiantes?");
console.log(todosAprobaron(estudiantes));