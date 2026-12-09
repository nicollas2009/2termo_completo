// Nome: Seu Nome Completo
// Turma: Sua Turma

// --- IMPORTAÇÃO DO ADAPTADOR E FUNÇÕES DE ARQUIVO ---
// Ajuste os nomes abaixo conforme os arquivos fornecidos pelo professor
const { lerArquivo, salvarArquivo } = require('./arquivo.cjs'); 
const { lerTexto, lerNumero, perguntarOperacao } = require('./adaptador.cjs');

// Carrega a lista inicial do livros.json
let livros = lerArquivo() || [];

// --- FUNÇÕES DE VALIDAÇÃO ---
function idValido(id) {
  return Number.isInteger(id) && id > 0;
}

function tituloValido(titulo) {
  return typeof titulo === 'string' && titulo.trim().length > 0;
}

function quantidadeValida(qtd) {
  return Number.isInteger(qtd) && qtd >= 0;
}

// --- OPERAÇÕES DO SISTEMA (CRUD) ---

function listar() {
  if (livros.length === 0) {
    console.log('Nenhum livro cadastrado na sala de leitura.');
    return;
  }

  for (const livro of livros) {
    console.log(`ID: ${livro.id} | Título: ${livro.titulo} | Quantidade: ${livro.quantidade}`);
  }
}

function buscar(id) {
  const idNum = Number(id);
  const livro = livros.find(item => item.id === idNum);

  if (!livro) {
    console.log(`Livro com ID ${idNum} não encontrado.`);
    return;
  }

  console.log(`ID: ${livro.id} | Título: ${livro.titulo} | Quantidade: ${livro.quantidade}`);
}

function cadastrar(id, titulo, quantidade) {
  const idNum = Number(id);
  const qtdNum = Number(quantidade);

  if (!idValido(idNum)) {
    console.log('Erro: O ID deve ser um número inteiro positivo.');
    return;
  }

  if (!tituloValido(titulo)) {
    console.log('Erro: O título não pode ser vazio.');
    return;
  }

  if (!quantidadeValida(qtdNum)) {
    console.log('Erro: A quantidade deve ser um número inteiro maior ou igual a zero.');
    return;
  }

  const jaExiste = livros.some(item => item.id === idNum);
  if (jaExiste) {
    console.log(`Erro: Já existe um livro cadastrado com o ID ${idNum}.`);
    return;
  }

  livros.push({
    id: idNum,
    titulo: titulo.trim(),
    quantidade: qtdNum
  });

  salvarArquivo(livros);
  console.log('Livro cadastrado com sucesso.');
}

function atualizar(id, novoTitulo, novaQuantidade) {
  const idNum = Number(id);
  const qtdNum = Number(novaQuantidade);

  const livro = livros.find(item => item.id === idNum);
  if (!livro) {
    console.log(`Erro: Livro com ID ${idNum} não existe.`);
    return;
  }

  if (!tituloValido(novoTitulo)) {
    console.log('Erro: O novo título não pode ser vazio. Dados anteriores mantidos.');
    return;
  }

  if (!quantidadeValida(qtdNum)) {
    console.log('Erro: A nova quantidade deve ser um inteiro maior ou igual a zero. Dados anteriores mantidos.');
    return;
  }

  livro.titulo = novoTitulo.trim();
  livro.quantidade = qtdNum;

  salvarArquivo(livros);
  console.log('Livro atualizado com sucesso.');
}

function excluir(id) {
  const idNum = Number(id);
  const indice = livros.findIndex(item => item.id === idNum);

  if (indice === -1) {
    console.log(`Erro: Livro com ID ${idNum} não encontrado. Nenhuma alteração feita.`);
    return;
  }

  livros.splice(indice, 1);
  salvarArquivo(livros);
  console.log('Livro excluído com sucesso.');
}

// --- EXECUÇÃO PRINCIPAL (CONEXÃO COM O ADAPTADOR) ---
// Adapte este trecho à forma como o adaptador do professor recebe os comandos
function executar() {
  const operacao = perguntarOperacao(); // Ex: 'listar', 'buscar', 'cadastrar', 'atualizar', 'excluir'

  if (operacao === 'listar') {
    listar();
  } else if (operacao === 'buscar') {
    const id = lerNumero('ID do livro: ');
    buscar(id);
  } else if (operacao === 'cadastrar') {
    const id = lerNumero('ID: ');
    const titulo = lerTexto('Título: ');
    const qtd = lerNumero('Quantidade: ');
    cadastrar(id, titulo, qtd);
  } else if (operacao === 'atualizar') {
    const id = lerNumero('ID do livro para atualizar: ');
    const titulo = lerTexto('Novo título: ');
    const qtd = lerNumero('Nova quantidade: ');
    atualizar(id, titulo, qtd);
  } else if (operacao === 'excluir') {
    const id = lerNumero('ID do livro para excluir: ');
    excluir(id);
  } else {
    console.log('Operação inválida.');
  }
}

executar();
const fs = require("node:fs");
const path = require("node:path");
const arquivo = path.join(__dirname,"livros.json");
