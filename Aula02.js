const pedido =
{
    cliente: "Rodrigo",
    produto: "Violão",
    valor: 3000,
    status: "Pendente"
};


const pedidoAtualizado =
{
    ...pedido,
    status: "Pago"
};
const { cliente, valor } = pedido;

console.log(pedido);
console.log(pedidoAtualizado);
console.log(cliente);
console.log(valor);