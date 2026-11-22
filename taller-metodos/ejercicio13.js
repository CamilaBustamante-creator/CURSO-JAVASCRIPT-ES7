//Ejercicio 13. Validación de pedidos
const pedidos = [
{ id: 1, total: 150000, estado: "Entregado" },
{ id: 2, total: 250000, estado: "Pendiente" },
{ id: 3, total: 90000, estado: "Entregado" },
{ id: 4, total: 300000, estado: "Entregado" }
];
function hayPedidosPendientes(pedidos){
    const pedidosPendientes = pedidos.some(pedido => pedido.estado === "Pendiente");
    return pedidosPendientes;
}
function todosLosPedidosSonValidos(pedidos){
    const pedidosValidos = pedidos.every(pedido => pedido.total > 0);
    return pedidosValidos;
}
function todosEntregados(pedidos){
    const pedidosEntregados = pedidos.every(pedido => pedido.estado === "Entregado");
    return pedidosEntregados;
}
console.log("¿Pedidos pendientes?");
console.log(hayPedidosPendientes(pedidos));
console.log("¿Todos los pedidos validos?");
console.log(todosLosPedidosSonValidos(pedidos));
console.log("¿Todos los pedidos entregados?");
console.log(todosEntregados(pedidos));









