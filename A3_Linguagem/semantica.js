export function verificar(ast){
    let erros = [];
    for (const obj of ast) {
        if (obj.tipo == "tela"){
            if (parseInt(obj.altura) <= 0){
                erros.push({ linha: obj.linhasParametros.altura, mensagem: "a tela precisa ter altura maiores que zero"})
            }else if (parseInt(obj.largura) <= 0){
                erros.push({linha: obj.linhasParametros.largura, mensagem: "a tela precisa ter largura maiores que zero"})
            }
        }

        if (obj.tipo == "forma" && obj.forma == "circulo"){
            if (parseInt(obj.raio) <= 0){
                erros.push({ linha: obj.linhasParametros.raio, mensagem: "o círculo precisa ter raio maior que zero"})
            }
        }

        if (obj.tipo == "forma" && obj.forma == "retangulo"){
            if (parseInt(obj.altura) <= 0){
                erros.push({ linha: obj.linhasParametros.altura, mensagem: "o retângulo precisa ter altura maiores que zero"})
            }else if (parseInt(obj.largura) <= 0){
                erros.push({linha: obj.linhasParametros.largura, mensagem: "o retângulo precisa ter largura maiores que zero"})
            }
        }
    }

    return erros
}