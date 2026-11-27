export function validarSvg(texto){
    const doc =  new DOMParser().parseFromString(texto, "image/svg+xml");
    const erro = doc.querySelector("parsererror");
    if (erro) {
        const detalhe = erro.textContent.trim().replace(/\s+/g, " ").slice(0, 220);

        return{
            ok:false,
            aviso:false,
            mensagem: "SVG inválido: " + detalhe
        };

    }
    return{
        ok: true,
        aviso: false,
        mensagem: "SVG válido!"
    };
}
export function desenharSvg(texto,destino){
    const resultado = validarSvg(texto);

    if (resultado.ok){
        destino.innerHTML = texto;
    }else{
        destino.innerHTML = "";
    }
    return resultado;
}
export function baixarSvg(texto){
    const blob = new Blob([texto], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");   
    link.href = url;
    link.download = "desenho.svg";


    link.click();

    
    URL.revokeObjectURL(url);
}


