//Ejercicio 10. Ordenar productos por precio
const productos = [
{ nombre: "Laptop", precio: 2500000 },
{ nombre: "Mouse", precio: 50000 },
{ nombre: "Monitor", precio: 900000 },
{ nombre: "Teclado", precio: 120000 }
];
function ordenarProductosPorPrecio(productos){
    const productosAscendente = productos.sort((producto1, producto2) => producto1.precio - producto2.precio);
    return productosAscendente;
}
console.log("Productos Original");
console.log(productos);
console.log("Productos ordenados por precio");
console.log(ordenarProductosPorPrecio(productos));