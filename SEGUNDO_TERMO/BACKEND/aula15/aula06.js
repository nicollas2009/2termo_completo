const Input = require("prompt-sync")({sigint: true});
const Produtos = [
    {id: 10, nome: "Agua", quantidade: 10},
    {id: 20, nome: "Suco", quantidade: 5}
]

function BuscarIndice(Produtos, id) {
    for (let i = 0; i < Produtos.length; i++) {
        if (Produtos[i].id === id) {
            return i
        }
    }
    return -1;
}

function CadastrarProduto(id, nome, quantidade) {
    if (!Number.isInteger(id) || id <= 0) {
        console.log("O ID deve ser um número inteiro possitivo.");
        return
    }
    if (BuscarIndice(Produtos, id) !== -1) {
        console.log("ID já cadastrado.");
        return;
    }
    const Produto = {
        id: id,
        nome: nome,
        quantidade: quantidade
    };
    Produtos.push(Produto);
}

function ListarProdutos() {
    for (let i = 0; i < Produtos.length; i++) {
        console.log("ID:", Produtos[i].id, "-", Produtos [i].nome, "- Quantidade:", Produtos[i].quantidade);
    }
}

const Id = Number(Input("ID do produto:  "));
const Nome = Input("Nome do produto:  ");
const Quantidade = Number(Input("Quantidade:  "));
CadastrarProduto(Id, Nome, Quantidade);
ListarProdutos();