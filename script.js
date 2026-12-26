// Configurações e estado inicial do jogo
const MAX_TENTATIVAS = 10;
let numeroSecreto = gerarNumeroAleatorio();
let tentativasRestantes = MAX_TENTATIVAS;
let jogoAtivo = true;

// Seleção dos elementos do DOM
const inputPalpite = document.getElementById('palpite');
const btnChutar = document.getElementById('btnChutar');
const btnReiniciar = document.getElementById('btnReiniciar');
const textoMensagem = document.getElementById('mensagem');
const textoTentativas = document.getElementById('tentativas');

// Gera um número inteiro entre 1 e 100
function gerarNumeroAleatorio() {
    return Math.floor(Math.random() * 100) + 1;
}

// Função principal executada ao clicar em "Chutar"
function verificarPalpite() {
    if (!jogoAtivo) return;

    const palpite = parseInt(inputPalpite.value, 10);

    // Validação da entrada
    if (isNaN(palpite) || palpite < 1 || palpite > 100) {
        exibirMensagem('Por favor, digite um número válido entre 1 e 100.', 'erro');
        inputPalpite.value = '';
        inputPalpite.focus();
        return;
    }

    // Decrementa o contador de tentativas válidas
    tentativasRestantes--;
    textoTentativas.textContent = `Tentativas restantes: ${tentativasRestantes}`;

    // Comparação do palpite com o número secreto
    if (palpite === numeroSecreto) {
        exibirMensagem(`Parabéns! Você acertou o número secreto (${numeroSecreto})!`, 'sucesso');
        encerrarJogo();
    } else if (tentativasRestantes === 0) {
        exibirMensagem(`Você perdeu! O número secreto era ${numeroSecreto}.`, 'erro');
        encerrarJogo();
    } else if (palpite < numeroSecreto) {
        exibirMensagem(`O número secreto é MAIOR que ${palpite}.`, 'dica');
    } else {
        exibirMensagem(`O número secreto é MENOR que ${palpite}.`, 'dica');
    }

    inputPalpite.value = '';
    inputPalpite.focus();
}

// Atualiza o texto e a cor da mensagem de feedback
function exibirMensagem(texto, tipo) {
    textoMensagem.textContent = texto;
    textoMensagem.className = `mensagem ${tipo}`;
}

// Bloqueia controles e exibe botão de reinício
function encerrarJogo() {
    jogoAtivo = false;
    inputPalpite.disabled = true;
    btnChutar.disabled = true;
    btnReiniciar.classList.remove('hidden');
}

// Reseta o estado para uma nova partida
function reiniciarJogo() {
    numeroSecreto = gerarNumeroAleatorio();
    tentativasRestantes = MAX_TENTATIVAS;
    jogoAtivo = true;

    inputPalpite.disabled = false;
    btnChutar.disabled = false;
    inputPalpite.value = '';
    btnReiniciar.classList.add('hidden');

    textoTentativas.textContent = `Tentativas restantes: ${tentativasRestantes}`;
    exibirMensagem('Boa sorte! Faça seu primeiro chute.', '');
    inputPalpite.focus();
}

// Eventos
btnChutar.addEventListener('click', verificarPalpite);
btnReiniciar.addEventListener('click', reiniciarJogo);

// Permite enviar o palpite pressionando Enter
inputPalpite.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        verificarPalpite();
    }
});
