//Ejercicio 15. Sistema de inventario y facturación
const productos = [
{ id: 1, nombre: "Laptop", precio: 2500000, stock: 5 },
{ id: 2, nombre: "Mouse", precio: 50000, stock: 0 },
{ id: 3, nombre: "Teclado", precio: 120000, stock: 8 },
{ id: 4, nombre: "Monitor", precio: 900000, stock: 3 },
{ id: 5, nombre: "Audífonos", precio: 150000, stock: 0 }
];
function obtenerDisponibles(productos){
    const disponibles = productos.filter(producto => producto.stock > 0);
    return disponibles;
}
function aplicarIVA(productos){
    const precioConIva = productos.map(producto => {
    return {
    ...producto,
      precioConIVA: producto.precio * 1.19
    };
});
    return precioConIva;
}
function buscarProducto(productos, id){
    const productoEncontrado = productos.find(producto => producto.id == id);
    return productoEncontrado;
}
function hayAgotados(productos){
    const agotados = productos.some(producto => producto.stock == 0);
    return agotados;
}
function todosTienenPrecio(productos){
    const productosConPrecio = productos.every(producto => producto.precio > 0);
    return productosConPrecio;
}
function calcularValorInventario(productos){
    const totalValorInventario = productos.reduce((acumulador, producto) => acumulador + producto.precio * producto.stock, 0);
    return totalValorInventario;
}
function ordenarPorPrecio(productos){
    const productosOrdenadosASC = [...productos].sort((productoA, productoB) => productoA.precio - productoB.precio);
    return productosOrdenadosASC;
}
console.log("===== PRODUCTOS DISPONIBLES =====");
console.log(obtenerDisponibles(productos));

console.log("===== PRODUCTOS CON IVA =====");
console.log(aplicarIVA(productos));

console.log("===== BÚSQUEDA DE PRODUCTO =====");
console.log(buscarProducto(productos, 3));

console.log("===== ¿HAY PRODUCTOS AGOTADOS? =====");
console.log(hayAgotados(productos));

console.log("===== ¿TODOS TIENEN PRECIO MAYOR A CERO? =====");
console.log(todosTienenPrecio(productos));

console.log("===== VALOR TOTAL DEL INVENTARIO =====");
console.log(calcularValorInventario(productos));

console.log("===== PRODUCTOS ORDENADOS POR PRECIO =====");
console.log(ordenarPorPrecio(productos));

console.log("===== INVENTARIO ORIGINAL =====");
console.log(productos);