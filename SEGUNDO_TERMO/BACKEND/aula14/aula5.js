const fs = require("node:fs");
const path = require("node:path");
const arquivo = path.join(__dirname,"materiais.json");

const texto = fs.readFile(arquivo, "utf8");
const recuperados = JSON.parse(texto);
console.log(recuperados[0].nome);
console.log(`Quantidade: ${recuperados[0].quantidade}`)

try {
    JSON.parse('[{"id":1"nome":"mouse"}]');
}catch (erro){
    
}



