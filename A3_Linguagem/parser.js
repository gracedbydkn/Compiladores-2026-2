export function analisarSintatico(tokens) {
    let i = 0;      // ponteiro: posição do token atual na lista de tokens

    function esperar(tipo) {
        const token = tokens[i];                             // o token da vez

        if (token === undefined) {                           // acabaram os tokens
            throw new Error("Erro sintático: esperado " + tipo + ", mas o programa terminou");
        }

        if (token.tipo !== tipo) {                           // não é o tipo que a gramática pede
            throw new Error("Erro sintático na linha " + token.linha +
                ": esperado " + tipo + ", encontrado " + token.tipo);
        }

        i = i + 1;                                           // era o certo: consome e avança
        return token;
    }

    function lista() {
        const comandos = [];
        while (i < tokens.length) {
            comandos.push(comando())
        }
        return comandos;
    }

    function analisarParametro() {
        esperar("ABRE");
        const parametros = {};
        const linhasParametros = {};

        while (tokens[i] && tokens[i].tipo !== "FECHA") {
            const tokenChave = tokens[i];

            if (["LARGURA", "ALTURA", "POSICAOX", "POSICAOY", "RAIO", "COR", "ESPESSURA", "BORDA", "PREENCHIMENTO", "FORMATO"].includes(tokenChave.tipo)) {
                i++;
                const tokenValor = tokens[i];
                if (!tokenValor || (tokenValor.tipo !== "NUM" && tokenValor.tipo !== "COR")) {
                    throw new Error(`Erro sintático na linha ${tokenValor?.linha || tokenChave.linha}: esperado um valor (número ou cor) para ${tokenChave.lexema}`);
                }
                i++;

            const chave = tokenChave.tipo.toLowerCase();
            parametros[chave] = tokenValor.lexema;
            linhasParametros[chave] = tokenChave.linha;
            } else {
                throw new Error(`Erro sintático na linha ${tokenChave.linha}: propriedade inesperada '${tokenChave.lexema}'`);
            }
        }

        esperar("FECHA");
        return { parametros, linhasParametros };
    }

    function comando() {
        const token = tokens[i];

        if (token === undefined) {
            throw new Error("Erro sintático: esperado um comando, mas o programa terminou");
        }

        if (token.tipo === "TELA") {                      // comando → TELA COR
            esperar("TELA");

            let cor = "branco";
            if (tokens[i] && tokens[i].tipo === "COR") {
                cor = esperar("COR").lexema;
            }

            let parametros = {};
            let linhasParametros = {};
            if (tokens[i] && tokens[i].tipo === "ABRE") {
                ({ parametros, linhasParametros } = analisarParametro())
                console.log(linhasParametros)
            }

            return { tipo: "tela", cor, ...parametros, linhasParametros, linha: token.linha };
        } else if (token.tipo === "FORMA") {
            const formaToken = esperar("FORMA");

            let parametros = {};
            let linhasParametros = {};
            if (tokens[i] && tokens[i].tipo === "ABRE") {
                ({ parametros, linhasParametros } = analisarParametro())
                console.log(linhasParametros)
            }
            return { tipo: "forma", forma: formaToken.lexema, ...parametros, linhasParametros, linha: token.linha }
        } else {
            throw new Error("Erro sintático na linha " + token.linha +
                ": esperado um comando, encontrado " + token.tipo);
        }
    }

    const comandos = lista();

    if (i < tokens.length) {                                 // sobrou algum token?
        const token = tokens[i];
        throw new Error("Erro sintático na linha " + token.linha +
            ": esperado o fim do programa, encontrado " + token.tipo);
    }

    return comandos
}