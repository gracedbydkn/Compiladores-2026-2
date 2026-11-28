import { analisarLexico } from "./lexer.js";
import { analisarSintatico } from "./parser.js";
import { verificar } from "./semantica.js";
import { gerarSVG } from "./gerador.js";
import { desenharSvg,baixarSvg } from "./svg.js";

const ESTILO = {
    erro: "rounded-md border-l-4 border-red-500 bg-red-50 px-3 py-2 text-sm text-red-800",
    aviso: "rounded-md border-l-4 border-amber-500 bg-amber-50 px-3 py-2 text-sm text-amber-800",
    ok: "rounded-md border-l-4 border-emerald-500 bg-emerald-50 px-3 py-2 text-sm text-emerald-800",
};

// Mostra uma lista de mensagens { nivel, etapa, texto } dentro de um elemento
function mostrar(elemento, lista) {
    elemento.innerHTML = "";
    for (const m of lista) {
        const p = document.createElement("p");
        p.className = ESTILO[m.nivel];
        p.textContent = m.etapa ? m.etapa + ": " + m.texto : m.texto;     // textContent: nunca interpreta o texto
        elemento.appendChild(p);
    }
}

function analisar() {
    const texto = document.getElementById("entrada").value;
    const area = document.getElementById("mensagens");
    const mensagens = [];
    document.getElementById("tokens").textContent = "";
    document.getElementById("ast").textContent = "";

    // 1) léxico
    let resultado;
    try {
        resultado = analisarLexico(texto);
    } catch (falha) {
        mensagens.push({ nivel: "aviso", etapa: "Léxico", texto: falha.message });
        mostrar(area, mensagens);
        return;
    }




    const linhasTokens = [];
    for (const token of resultado.tokens) {
        linhasTokens.push("linha " + token.linha + "  " + token.tipo.padEnd(14) + '"' + token.lexema + '"');
    }
    document.getElementById("tokens").textContent = linhasTokens.join("\n");

    if (resultado.erros.length > 0) {                        // com erro léxico, o sintático não roda
        for (const erro of resultado.erros) {
            mensagens.push({ nivel: "erro", etapa: "Erro léxico", texto: 'linha ' + erro.linha + ': "' + erro.lexema + '" não forma nenhum token' });
        }
        mostrar(area, mensagens);
        return;
    }

    // } else {
    //     try {
    //         const ast = analisarSintatico(tokens);
    //         linhas.push("Análise sintática: programa válido");
    //         linhas.push(JSON.stringify(ast, null, 2));
    //         console.log("AST",ast)
    //     } catch (falha) {
    //         linhas.push(falha.message);
    //     }
    // }

    // 2) sintático
    let ast;
    try {
        ast = analisarSintatico(resultado.tokens);
        console.log(ast)
    } catch (falha) {
        mensagens.push({ nivel: "erro", etapa: "", texto: falha.message });          // a mensagem do parser já diz "Erro sintático..."
        mostrar(area, mensagens);
        return;
    }
    if (ast === undefined) {
        mensagens.push({ nivel: "aviso", etapa: "Sintático", texto: "parser.js ainda não devolve a AST: complete analisarSintatico()." });
        mostrar(area, mensagens);
        return;
    }
    document.getElementById("ast").textContent = JSON.stringify(ast, null, 2);
    mensagens.push({ nivel: "ok", etapa: "Sintático", texto: "programa válido." });
    
    // 3) semântico (Fase 2)
    let errosSemanticos;
    try {
        errosSemanticos = verificar(ast);
    } catch (falha) {
        mensagens.push({ nivel: "erro", etapa: "Semântico", texto: falha.message });
        mostrar(area, mensagens);
        return;
    }
    if (errosSemanticos === undefined) {
        mensagens.push({ nivel: "aviso", etapa: "Semântico", texto: "verificar() ainda não foi implementada (Fase 2)." });
    } else if (errosSemanticos.length > 0) {
        for (const erro of errosSemanticos) {
            mensagens.push({ nivel: "erro", etapa: "Erro semântico", texto: "linha " + erro.linha + ": " + erro.mensagem });
        }
        mostrar(area, mensagens);
        return;
    } else {
        mensagens.push({ nivel: "ok", etapa: "Semântico", texto: "programa válido." });
    }

    mostrar(area, mensagens);
    const svg = gerarSVG(ast);

    document.getElementById("saida").value = svg;

    const figura = document.getElementById("figura");

    const validacao = desenharSvg(svg, figura);
    
    if (!validacao.ok){
        mensagem.push({
            nivel: "erro",
            etapa: "SVG",
            texto: validacao.mensagem
        });
        mostrar(area,mensagem);
    }



    //document.getElementById("saida").textContent = linhas.join("\n");
}

document.getElementById("btn-analisar").addEventListener("click", analisar);
document.getElementById("btn-desenhar").addEventListener("click", () => {
    const texto = document.getElementById("saida").value;
    const figura = document.getElementById("figura");

    const validacao = desenharSvg(texto, figura);

    if (!validacao.ok) {
        mostrar(document.getElementById("mensagens"), [
            {
                nivel: "erro",
                etapa: "SVG",
                texto: validacao.mensagem
            }
        ]);
    }
});
document.getElementById("btn-baixar").addEventListener("click", () => {
    const texto = document.getElementById("saida").value;
    baixarSvg(texto);
});