//EJERCICIO 02 | Calculadora de descuentos
function calcularDescuento(precio, porcentajeDescuento){
    if (porcentajeDescuento < 0 || porcentajeDescuento > 100){
        return `El porcentaje de descuento debe estar entre 0 y 100`;
    }
    let descuento = precio * porcentajeDescuento / 100;
    let precioFinal = precio - descuento;
    return `El precio final es ${precioFinal}`;
}
const producto1 = calcularDescuento(100000, 10);
const producto2 = calcularDescuento(250000, 20);
const producto3 = calcularDescuento(80000, 5);
console.log(`El precio final del producto 1 es: $${producto1}`);
console.log(`El precio final del producto 2 es: $${producto2}`);
console.log(`El precio final del producto 3 es: $${producto3}`);