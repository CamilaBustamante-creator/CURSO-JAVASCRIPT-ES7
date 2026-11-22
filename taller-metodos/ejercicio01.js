//Ejercicio 1. Aplicar descuentos a productos
const precios = [50000, 120000, 80000, 200000, 35000];
function aplicarDescuento(precios){
    const nuevosPrecios = precios.map(precio => precio - (precio * 0.10));
    return nuevosPrecios;
}
console.log("Precios originales");
console.log(precios);
console.log("Nuevos precios con el descuento aplicado");
console.log(aplicarDescuento(precios));