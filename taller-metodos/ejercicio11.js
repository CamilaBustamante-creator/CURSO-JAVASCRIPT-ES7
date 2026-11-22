//Ejercicio 11. Procesamiento de salarios
const empleados = [
{ nombre: "Ana", salario: 1800000 },
{ nombre: "Carlos", salario: 3200000 },
{ nombre: "Laura", salario: 2500000 },
{ nombre: "Pedro", salario: 4000000 }
];
function aumentarSalarios(empleados){
    const salariosInferiores = empleados.filter(empleado => empleado.salario < 3000000);
    const nuevosSalarios = salariosInferiores.map(empleado => {
        const salarioNuevo = empleado.salario * 1.08;

        return {
            nombre: empleado.nombre,
            salarioOriginal: empleado.salario,
            salarioNuevo: salarioNuevo
        };
    });
    return nuevosSalarios;
}
console.log("Empleados originales:");
console.log(empleados);
console.log("Empleados con el aumento salarial:");
console.log(aumentarSalarios(empleados));