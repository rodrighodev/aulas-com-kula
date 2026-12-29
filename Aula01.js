const produtos = [
    { nome: "Teclado", preco: 150, emEstoque: true },
    { nome: "Violão", preco: 500, emEstoque: true },
    { nome: "Bateria", preco: 1200, emEstoque: false }
];

const produtosEmEstoque = produtos.filter(prd => prd.emEstoque);
const nomes = produtosEmEstoque.map(prd => prd.nome);
const total = produtosEmEstoque.reduce((acumulador, prd) => acumulador + prd.preco, 0);
console.log(produtosEmEstoque);
console.log(nomes);
console.log(total);
  