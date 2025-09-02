const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");


const perguntas = [
    {
        enunciado: "A liberdade de expressão é o direito de manifestar opiniões livremente, essencial para a democracia. No entanto, ela tem limites e não inclui discursos que incitam ódio, violência ou discriminação contra grupos por motivos como raça, religião ou gênero. O discurso de ódio, por ferir direitos fundamentais, não é protegido por esse direito.A liberdade de expressão é o direito de manifestar opiniões livremente, essencial para a democracia. No entanto, ela tem limites e não inclui discursos que incitam ódio, violência ou discriminação contra grupos por motivos como raça, religião ou gênero. O discurso de ódio, por ferir direitos fundamentais, não é protegido por esse direito.",
        alternativas: [
            {
                texto: "Isso é assustador!",
                afirmacao: "afirmação"
            },
            {
                texto: "Isso é maravilhoso!",
                afirmacao: "afirmação"
            }
        ]
    },
       {
        enunciado: "Certo! Agora falando sobre opinião política, se alguma familiar seus entra nesse assunto e da seu ponto de vista, isso seria para você liberdade de expressão ou discurso de ódio?",
        alternativas: [
            {
                texto: "Liberdade de expresão!",
                afirmacao: "afirmação"
            },
            {
                texto: "Discurso de ódio!",
                afirmacao: "afirmação"
            }
        ]
    },
    {
        enunciado: "Ok! Agora se está rolando uma fofoca na sua sala, e seu nome está no meio e estão citando características suas o que você pensaria?",
        alternativas: [
            {
                texto: "Liberdade de expresão!",
                afirmacao: "afirmação"
            },
            {
                texto: "Discurso de ódio!",
                afirmacao: "afirmação"
            }
        ]
    },
    {
       enunciado: "Certo dia, No seu emprego um funcionário não está adequado ao nível necessário para atuar em sua área, porém ele é seu amigo muito próximo e você precisa lidar com essa situação antes que algo pior aconteça, oque você faria?",
        alternativas: [
            {
                texto: "Conversaria com meu amigo para ele tomar alguma decições certa para ele não ter problemas futuramente, prejudicando até mesmo você!",
                afirmacao: "afirmação"
            },
            {
                texto: "Correria até seu superior e falaria altas e boas sobre seu amigo prejudicando seu colega de trabalho",
                afirmacao: "afirmação"
            }
        ]
    },
];


let atual = 0;
let perguntaAtual;
let historiaFinal = "";

function mostraPergunta() {
    if (atual >= perguntas.length) {
        mostraResultado();
        return;
    }
    perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    caixaAlternativas.textContent = "";
    mostraAlternativas();
}

function mostraAlternativas(){
    for(const alternativa of perguntaAtual.alternativas) {
        const botaoAlternativas = document.createElement("button");
        botaoAlternativas.textContent = alternativa.texto;
        botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botaoAlternativas);
    }
}

function respostaSelecionada(opcaoSelecionada) {
    const afirmacoes = opcaoSelecionada.afirmacao;
    historiaFinal += afirmacoes + " ";
    atual++;
    mostraPergunta();
}

function mostraResultado() {
    caixaPerguntas.textContent = "Em 2049...";
    textoResultado.textContent = "Você percebe como comentário alheios influenciam no seu dia a dia, mas com a sabedoria do que é dircurso de ódio e liberdade de expressão você consegue decifrar cada sentido de cada comentário.";
    caixaAlternativas.textContent = "";
}

mostraPergunta();