function verificar(nome,quantidade) {
    if (nome.trim() !== "" && Number.isInteger(quantidade)  && quantidade >= 0){
        console.log("pode Cadastrar");
    } else {
        console.log("Dados invalidos");
    }
}
verificar("Mouse", 4);
verificar("Mouse", 0);
verificar("Mouse", -1);
verificar("", 4);
verificar("     ", 4);
verificar("Mouse", 2.5);