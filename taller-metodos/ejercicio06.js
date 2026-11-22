//Ejercicio 6. Verificar productos agotados
const inventario = [
{ nombre: "Laptop", stock: 5 },
{ nombre: "Mouse", stock: 0 },
{ nombre: "Teclado", stock: 8 },
{ nombre: "Monitor", stock: 3 }
];
function hayProductosAgotados(inventario){
    const agotados = inventario.some(producto => producto.stock == 0);
    return agotados;
}
console.log("¿Hay productos agotados?");
console.log(hayProductosAgotados(inventario));