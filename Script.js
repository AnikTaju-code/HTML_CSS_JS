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