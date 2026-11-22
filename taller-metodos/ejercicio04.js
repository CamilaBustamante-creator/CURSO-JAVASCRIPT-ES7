//Ejercicio 4. Filtrar productos económicos
const productos = [
{ nombre: "Mouse", precio: 45000 },
{ nombre: "Teclado", precio: 85000 },
{ nombre: "Monitor", precio: 750000 },
{ nombre: "Audífonos", precio: 95000 },
{ nombre: "Laptop", precio: 2500000 }
];
function  obtenerProductosEconomicos(productos){
    const productosEconomicos = productos.filter(producto => producto.precio < 100000);
    return productosEconomicos;
}
console.log("Productos económicos");
console.log(obtenerProductosEconomicos(productos));