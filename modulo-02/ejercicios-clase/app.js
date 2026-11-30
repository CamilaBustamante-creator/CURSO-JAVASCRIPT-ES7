//Función con parámetros
function saludarAprendiz(nombre) {
    return `Hola, ${nombre}! Bienvenido al curso de JavaScript.`;
}
console.log(saludarAprendiz("Maria"));

function saludarAprendiz2(nombre) {
    console.log(`Hola, ${nombre}! Bienvenido al curso de JavaScript.`);
}
saludarAprendiz2("Carlos");

function sumar(num1, num2) {
    return num1 + num2;
}
//console.log(`La suma de 5 y 3 es ${sumar(5, 3)}`); //Llamada a la función
const resultadoSuma = sumar(5, 3);
console.log(`El resultado de la suma es: ${resultadoSuma}`);

//Expresiones de función
const dividir = function (num1, num2) {
    if (num2 === 0) {
        return "Error: No se puede dividir por cero";
    }
    return num1 / num2;
}
console.log(`El resultyado de la división es: ${dividir(10, 2)}`); //Llamada a la función

//Arrow function
const multiplicar = (num1, num2) => num1 * num2;
console.log(`El resultado de la multiplicación es: ${multiplicar(4, 5)}`); //Llamada a la función

const impuesto = 0.19;
function calcularPrecioConImpuesto(precio){
    const valorImpuesto = precio * impuesto;
    return precio + valorImpuesto;
}
console.log(`El precio con impuesto es: ${calcularPrecioConImpuesto(100)}`);
//console.log(valorImpuesto) //Error porque la variable sólo existe dentro de la función

//Ejercicios

//1. Calcular área rectangulo (base, altura)
const calcularArea = (base, altura) => base * altura
console.log(`El área del réctangulo es: ${calcularArea(20, 15)}`);

//2. Preguntar si un aprendiz es mayor de edad (edad)

function validarMayoriaEdad(edad){
    if (edad >= 18) {
        return `El aprendiz es mayor de edad`;
    } else {
        return `El aprendiz no es mayor de edad`
    }
}
console.log(validarMayoriaEdad(15));

//3. Convertir celsius a fahrenheit (celsius)

function convertirCelsius (valor){
    let fahrenheit = (valor * 9 / 5) +32;
    return `${valor}°C = ${fahrenheit}°F`;
}
console.log(convertirCelsius(80));

//4. Calcular descuento de un producto (precio, porcentaje)

let precioFinal;
function calcularDescuento (precio, porcentaje) {
    let descuento = precio * porcentaje / 100;
    precioFinal = precio - descuento;
    return `El descuento del producto es: ${descuento}`;
}
console.log(calcularDescuento(80000, 65));
console.log(`El precio final del producto es: ${precioFinal}`);

//5. Preguntar si un número es par (numero)

function validarNumeroPar(numero) {
    if (numero % 2 == 0 ) {
        return `${numero} es un número par`;
    } else {
        return `${numero} no es un número par`;
    }
}
console.log(validarNumeroPar(524));

//Arrays
const calificaciones = [85, 90, 78, 92, 88];
console.log(`La primera calificación es: ${calificaciones[0]}`); //posicion 1
console.log(`La segunda calificación es: ${calificaciones[1]}`);
console.log(`La tercera calificación es: ${calificaciones[2]}`);
console.log(`La cuarta calificación es: ${calificaciones[3]}`);
console.log(`La quinta calificación es: ${calificaciones[4]}`);
console.log(`La última calificación es: ${calificaciones[calificaciones.length -1]}`); //Accediendo al último elemento de la lista

//Recorrer arreglos
const precios = [1000, 2000, 3000, 4000, 5000];
for (let i = 0; i < precios.length; i++) { //precios.length cuenta cuantos elementos hay en el array
    console.log(precios[i]);
}

for (const precio of precios) {
    console.log(precio);
}

const productos = ["Laptop", "Telefono", "Tablet", "Monitor", "Teclado"];
productos.push("Mouse"); //Agrega un nuevo producto al final del arreglo
console.log(productos);

productos.pop(); //Elimina el último producto del arreglo
console.log(productos);

//Objetos
const aprendiz = {
    nombre: "Ana",
    edad: 25,
    curso: "JavaScript",
    matriculado: true,
}
console.log(`El nombre del aprendiz es: ${aprendiz.nombre}`);
console.log(`La edad del aprendiz es: ${aprendiz.edad}`);
console.log(`El curso del aprendiz es: ${aprendiz.curso}`);
console.log(`El aprendiz está matriculado: ${aprendiz.matriculado}`);

const products = [
    { nombre: "Laptop", precio: 1000},
    { nombre: "Telefono", precio: 2000},
    { nombre: "Tablet", precio: 3000},
    { nombre: "Monitor", precio: 4000},
];
console.log(products[0].nombre); //Accede al nombre del primer producto
console.log(products[1].precio); //Accede al precio del segundo producto

//Destructuracción de objetos: traer una propiedad y asignarsela a una variable
const aprendiz2 = {
    nombre: "Luis",
    edad: 30,
    curso: "JavaScript",
    matriculado: false,
}
const {nombre, edad, curso, matriculado} = aprendiz2;
console.log(nombre);
console.log(edad);
console.log(curso);
console.log(matriculado);

//Destructurar arreglos
const numeros = [100, 500, 300, 200];
const [primerNumero, segundoNumero, tercerNumero, cuartoNumero] = numeros;
console.log(primerNumero);
console.log(segundoNumero);
console.log(tercerNumero);
console.log(cuartoNumero);

//Spreas operator / Operador de propagación 
const colores = ["Rojo", "Verde", "Azul"];
const copiaColores = [...colores]; //Crea una copia del arreglo de colores
copiaColores.push("Amarillo"); //Agrega un color a la copia del arreglo
console.log(colores);
console.log(copiaColores);

const tarea = {
    titulo: "Aprender JavaScript",
    descripcion: "Completar el curso de JavaScript en 30 días",
    completado: false,
}
const actualizaTarea = {...tarea, completado: true}; //Crea una copia del objeto tarea
console.log(tarea); //Muestra el objeto original
console.log(actualizaTarea); //Muestra la copia del objeto con la actualización
console.log(actualizaTarea.completado); //Muestra el valor de la propiedad completado de la copia del objeto

// MÉTODOS DE PROCESAMIENTO DE COLECCIONES
//METODO MAP
const precios3 = [1000, 2000, 3000, 4000, 5000];
const preciosConImpuesto = precios3.map(precio => precio * 1.19); // Aplica un impuesto del 19% a cada precio
console.log(preciosConImpuesto); // Muestra el arreglo con los precios con impuesto

// MÉTODO FILTER
const edadesDos = [15, 22, 18, 30, 25, 17];
const mayoresDeEdad = edadesDos.filter(edad => edad >= 18); // Filtra las edades mayores o iguales a 18
console.log(mayoresDeEdad); // Muestra el arreglo con las edades mayores de edad
const productosDos = [
    { nombre: "Laptop", precio: 10000 },
    { nombre: "Teléfono", precio: 5000 },
    { nombre: "Tablet", precio: 3000 },
    { nombre: "Monitor", precio: 2000 },
];
const productosCaros = productosDos.filter(producto => producto.precio > 4000); // Filtra los productos con precio mayor a 4000
console.log(productosCaros); // Muestra el arreglo con los productos caros

// MÉTODO FIND
const productosTres = [
    { nombre: "Laptop", precio: 10000 },
    { nombre: "Teléfono", precio: 5000 },
    { nombre: "Tablet", precio: 3000 },
    { nombre: "Monitor", precio: 2000 },
];
const encontrado = productosTres.find(producto => producto.nombre === "Tablet"); // Busca el producto con nombre "Tablet"
console.log(encontrado); // Muestra el producto encontrado

// MÉTODO SOME EVERY
const notas = [85, 90, 78, 92, 88];
const hayAprobados = notas.some(nota => nota >= 60);
console.log(hayAprobados); // Muestra true si hay al menos una nota aprobatoria

// MÉTODO EVERY
const todasAprobadas = notas.every(nota => nota >= 60);
console.log(todasAprobadas); // Muestra true si todas las notas son aprobatorias

// MÉTODO REDUCE 
const ventasDos = [1000, 2000, 3000, 4000, 5000];
const totalVentas = ventasDos.reduce((acumulador, venta) => acumulador + venta, 0); // Suma todas las ventas
console.log(totalVentas); // Muestra el total de ventas

// MÉTODO SORT
const numerosDos = [5, 2, 9, 1, 5, 6];
const numerosOrdenados = numerosDos.sort((a, b) => a - b); // Ordena los números de menor a mayor
console.log(numerosOrdenados); // Muestra el arreglo con los números ordenados

//Ejercicio
const empleados = [
    {id: 3, nombre: "Ana", salario: 3000, estado: "Activo"},
    {id: 1, nombre: "Luis", salario: 5000, estado: "Inactivo"},
    {id: 2, nombre: "Carlos", salario: 4000, estado: "Activo"},
    {id: 4, nombre: "María", salario: 6000, estado: "Inactivo"},
];
//1. Obtener un arreglo con solamente nombres usando map
//2. Obtener empleados activos utilizando filter
//3. Encontrar el empleado con id: 3 mediante find
//4. Determinar si existe un salario superior a 7000 mediante some
//5. Verificar si todos los salarios son mayores a cero usando every
//6. Calcular la suma de los salarios usando reduce
//7. Ordenar los empleados por salario de menor a mayor usando sort

const nombres = empleados.map(empleado => empleado.nombre);
console.log(nombres);

const activos = empleados.filter(empleado => empleado.estado === "Activo");
console.log(activos);

const empleadoEncontrado = empleados.find(empleado => empleado.id == 3);
console.log(empleadoEncontrado);

const superior = empleados.some(empleado => empleado.salario > 7000);
console.log(superior);

const salarioMayorCero = empleados.every(empleado => empleado.salario > 0);
console.log(salarioMayorCero);

const sumaSalarios = empleados.reduce((acumulador, empleado) => acumulador + empleado.salario, 0);
console.log(sumaSalarios);

const empleadosOrdenados = empleados.sort((empleado1, empleado2) => empleado1.salario - empleado2.salario);
console.log(empleadosOrdenados);