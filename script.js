const perguntas = [
{
    pergunta: "💧 Sua fazenda precisa economizar água.",
    opcoes: ["Usar irrigação por gotejamento", "Usar irrigação tradicional"],
    producao: [10, 20],
    sustentabilidade: [20, -10]
},
{
    pergunta: "🌱 O solo está perdendo nutrientes.",
    opcoes: ["Rotação de culturas", "Monocultura"],
    producao: [15, 20],
    sustentabilidade: [20, -20]
},
{
    pergunta: "🐞 Uma praga surgiu na plantação.",
    opcoes: ["Controle biológico", "Uso excessivo de agrotóxicos"],
    producao: [15, 25],
    sustentabilidade: [20, -20]
},
{
    pergunta: "🌳 Existe uma área de mata próxima à fazenda.",
    opcoes: ["Preservar a vegetação", "Desmatar para ampliar a produção"],
    producao: [10, 25],
    sustentabilidade: [20, -30]
},
{
    pergunta: "♻️ Como descartar resíduos da produção?",
    opcoes: ["Reciclar e reutilizar", "Descartar incorretamente"],
    producao: [10, 15],
    sustentabilidade: [20, -20]
},
{
    pergunta: "🚜 Uma nova tecnologia pode aumentar a produção da fazenda. O que você faz?",
    opcoes: ["Adotar tecnologia sustentável", "Aumentar produção sem pensar no impacto ambiental"],
    producao: [20, 30],
    sustentabilidade: [20, -30]
}
];
   

let atual = 0;
let producao = 0;
let sustentabilidade = 0;
let bloqueado = false;

function iniciarJogo() {

    document.getElementById("inicio").style.display = "none";
    document.getElementById("jogo").style.display = "block";

    // 🔊 som ambiente
    const ambiente = document.getElementById("somAmbiente");
    ambiente.volume = 0.3;
    ambiente.play();

    atualizarBarras();
    
    carregarPergunta();
}

function carregarPergunta() {
    bloqueado = false;

    const p = perguntas[atual];

    document.getElementById("progresso").innerText =
        `Missão ${atual + 1} de ${perguntas.length}`;

    document.getElementById("barra").value = atual + 1;

    document.getElementById("pergunta").innerText = p.pergunta;
    document.getElementById("opcao1").innerText = p.opcoes[0];
    document.getElementById("opcao2").innerText = p.opcoes[1];
}

function tocarClique() {
    const som = document.getElementById("somClique");
    som.currentTime = 0;
    som.play();
}

function responder(opcao) {

    if (bloqueado) return;
    bloqueado = true;

    tocarClique();

    const p = perguntas[atual];

    producao += p.producao[opcao];
    sustentabilidade += p.sustentabilidade[opcao];

    document.getElementById("producao").innerText = producao;
    document.getElementById("sustentabilidade").innerText = sustentabilidade;
document.getElementById("producao").innerText = producao;
document.getElementById("sustentabilidade").innerText = sustentabilidade;

atualizarBarras();
    atual++;

    setTimeout(() => {
        if (atual < perguntas.length) {
            carregarPergunta();
        } else {
            mostrarResultado();
        }
    }, 300);
}

function mostrarResultado() {

    document.getElementById("jogo").style.display = "none";
    document.getElementById("resultado").style.display = "block";

    document.getElementById("somAmbiente").pause();

    const win = document.getElementById("somVitoria");
    win.play();

    if (typeof confetti === "function") {
        confetti();
    }

    document.getElementById("producaoFinal").innerText = producao;
    document.getElementById("sustentabilidadeFinal").innerText = sustentabilidade;

    let titulo = "";

    if (producao >= 60 && sustentabilidade >= 60) {
        titulo = "🏆 Mestre do Agro Sustentável";
    } else if (sustentabilidade >= 70) {
        titulo = "🌍 Guardião da Natureza";
    } else {
        titulo = "🌱 Aprendiz Rural";
    }

    document.getElementById("tituloFinal").innerText = titulo;
}

// botões
document.getElementById("barra").max = perguntas.length;
document.getElementById("barra").value = atual + 1;
// Configura a barra de progresso
document.getElementById("barra").max = perguntas.length;

// Eventos dos botões
document.getElementById("opcao1").addEventListener("click", () => responder(0));
document.getElementById("opcao2").addEventListener("click", () => responder(1));
function atualizarBarras() {

    let prod = Math.max(0, Math.min(100, producao));
    let sust = Math.max(0, Math.min(100, sustentabilidade));

    const barraProd = document.getElementById("barraProducao");
    const barraSust = document.getElementById("barraSustentabilidade");

    if (barraProd) {
        barraProd.style.width = prod + "%";
    }

    if (barraSust) {
        barraSust.style.width = sust + "%";
    }
}