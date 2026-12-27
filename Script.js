//calcularDesconto(preco, desconto) — devolve o preço depois do desconto percentual, utilizando uma função tradicional.

function calcularDesconto(preco, desconto) {
    let novo = preco*desconto;
    return preco - novo; 
}

//calcularIVA(preco, taxa) — devolve o preço com IVA, utilizando uma arrow function.

const total = (preco, taxa) => {preco + taxa;
    //considerei taxa como um numero e nao % se for % tem que fazer a conversao antes
};


//verificarIdade(idade) — devolve "Maior de idade" ou "Menor de idade", utilizando uma arrow function.
const idade = (idade) => {
    if (idade >=18) {
        return "Maior de idade";
    }else{
        return "Menor de idade";
    }
};

const produtos = [
    { nome: "Monitor", preco: 10000 },
    { nome: "Teclado", preco: 2000 },
    { nome: "Rato", preco: 1000 }
];


produtos.push({nome: "laptop", preco: 35000});
produtos[3].preco = 2500;

delete produtos[2];

let total= 0;
for(const produto of produtos){
    total = produto.preco + total;
}

console.log(total);

const produtos = [
    { nome: "Monitor", preco: 10000 },
    { nome: "Teclado", preco: 2500 },
    { nome: "Rato", preco: 1000 },
    { nome: "Laptop", preco: 35000 }
];

//1. Map: obter os preços de todos os produtos.
//2. Filter: obter os produtos que custam mais de 3000 MT.
//3. Find: encontrar o teclado.
//4. Reduce: calcular o preço médio dos produtos.
//5. Sort: ordenar os produtos por preço decrescente.

const precos = produtos.map(p => p.preco);

const produto = produtos.filter(p => p.preco >= 3000);

const teclado = produto.find(p => p.nome === "Teclado");

const p = produto.reduce((acumulator, p) => acumulator + p.preco, 0);

let prM = p/produto.length;