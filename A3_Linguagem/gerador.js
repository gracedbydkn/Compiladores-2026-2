export function gerarSVG(ast) {
    function percorrer(indice) {
        if (indice >= ast.length) {
            return "";
        }

        return gerarElemento(ast[indice]) + percorrer(indice + 1);
    }

    let svg = percorrer(0);

    svg += "</svg>";

    return svg;
}
function gerarElemento(no){
    
    let svg ="";
    if(no.tipo === "tela"){
        svg += `<svg width="${no.largura}" height="${no.altura}" xmlns="http://www.w3.org/2000/svg">`;
        svg += `<rect width="100%" height="100%" fill="${converterCor(no.cor)}"/>`
    }
    if (no.tipo === "forma"){
        switch (no.forma){
            case "retangulo":
                svg += `<rect
                    x="${no.posicaox}"
                    y="${no.posicaoy}"
                    width="${no.largura}"
                    height="${no.altura}"
                    fill="${converterCor(no.preenchimento)}"
                    stroke="${converterCor(no.borda)}"
                    stroke-width="${no.espessura}"
                />`;
                break;
            case "quadrado":
                svg +=  `<rect
                    x="${no.posicaox}"
                    y="${no.posicaoy}"
                    width="${no.largura}"
                    height="${no.altura}"
                    fill="${converterCor(no.preenchimento)}"
                    stroke="${converterCor(no.borda)}"
                    stroke-width="${no.espessura}"
                 />`;
                break;
           
            case "triangulo":
                svg += `<polygon
                    points="${Number(no.posicaox) + Number(no.largura) / 2},${no.posicaoy}
                            ${no.posicaox},${Number(no.posicaoy) + Number(no.altura)}
                            ${Number(no.posicaox) + Number(no.largura)},${Number(no.posicaoy) + Number(no.altura)}"
                    fill="${converterCor(no.preenchimento)}"
                    stroke="${converterCor(no.borda)}"
                    stroke-width="${no.espessura}"
                />`;
                break;
            case "circulo":
                svg += `<circle
                    cx="${no.posicaox}"
                    cy="${no.posicaoy}"
                    r="${no.raio}"
                    fill="${converterCor(no.preenchimento)}"
                    stroke="${converterCor(no.borda)}"
                    stroke-width="${no.espessura}"
                />`;
                break;
            
        }
    }
    return svg;
}
function converterCor(cor){
    const cores ={
        branco: "white",
        vermelho: "red",
        azul: "blue",
        verde: "green",
        amarelo: "yellow",
        roxo: "purple",
        preto: "black"
    };
    return cores[cor] || cor;
}

  
