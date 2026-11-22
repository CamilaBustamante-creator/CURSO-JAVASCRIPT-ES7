//Ejercicio 8. Calcular el total de una factura
const carrito = [
{ producto: "Mouse", precio: 50000, cantidad: 2 },
{ producto: "Teclado", precio: 120000, cantidad: 1 },
{ producto: "Monitor", precio: 800000, cantidad: 1 }
];
function calcularTotalFactura(carrito){
    const total = carrito.reduce((acumulador, producto) => acumulador + producto.precio * producto.cantidad, 0);
    return total;
}
console.log(`El total de la factura es: $${calcularTotalFactura(carrito)}`);