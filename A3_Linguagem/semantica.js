export function verificar(ast){
    let erros = [];
    for (const obj of ast) {
        if (obj.tipo == "tela"){
            if (parseInt(obj.altura) <= 0){
                throw new Error(`linha ${obj.linhasParametros}: a tela precisa ter largura e altura maiores que zero`)
            }
        }
    }
}