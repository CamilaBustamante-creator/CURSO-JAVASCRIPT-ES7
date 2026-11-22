//Ejercicio 12. Informe de ventas
const ventas = [
{ vendedor: "Ana", valor: 500000 },
{ vendedor: "Luis", valor: 1200000 },
{ vendedor: "Ana", valor: 800000 },
{ vendedor: "Pedro", valor: 350000 },
{ vendedor: "Luis", valor: 900000 }
];
function calcularVentasVendedor(ventas, nombre){
    const ventasXvendedor = ventas.filter(venta => venta.vendedor === nombre);
    const totalVentas = ventasXvendedor.reduce((acumulador, venta) => acumulador + venta.valor, 0);
    return totalVentas;
}
console.log("Total ventas del vendedor");
console.log(calcularVentasVendedor(ventas, "Ana"));