function verificar(nome,quantidade) {
    if (nome.trim() !== "" && Number.isInteger
    (quantidade) && quantidade >= 0){  
    } else {
        console.log("Dados Inválidos");
    }
}
verificar("Mouse", 4);
verificar("Mouse", 0);
verificar("Mouse", 4);
verificar("Mouse", -1);
verificar("", 4);
verificar("      ", 4);
verificar("Mouse", 2.5);