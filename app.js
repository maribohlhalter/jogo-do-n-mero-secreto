let listaNumeroSorteados = [];
let numeroLimite = 10;
let numeroSecreto = numeroAleatorio();
let tentativas = 1;

function textoNaTela(tag, texto) {
 let campo = document.querySelector(tag);
campo.innerHTML = texto;
}

textoNaTela('h1', 'jogo do número secreto');
textoNaTela('p', 'digite um número de 0 a 10;');

function verificarChute() {
    let chute = document.querySelector('input').value;
    console.log(chute == numeroSecreto);
    if (chute == numeroSecreto) {
        textoNaTela('h1', 'parabens!');
        let palavraTentativas = tentativas == 1 ? 'tentativa' : 'tentativas';
        let mensagensTentativas = ' você acertou o número secreto com ' + tentativas + ' ' + palavraTentativas + '!';
        textoNaTela('p', mensagensTentativas);
        document.getElementById('reiniciar').removeAttribute('disabled');
    }
    else if (chute > numeroSecreto) {
        textoNaTela('p', 'o número secreto é menor!');
    }
    else {
        textoNaTela('p', 'o número secreto é maior!');
    }
    tentativas++;
    limparCampo();
}

function limparCampo() {
    chute = document.querySelector('input');
    chute.value = ' ';
}
function numeroAleatorio() {
let numeroEscolhido =  parseInt(Math.random() * numeroLimite + 1);
let quantidadeDeElementos = listaNumeroSorteados.length;
if (quantidadeDeElementos == numeroLimite) {
    listaNumeroSorteados = [];
}
if (listaNumeroSorteados.includes(numeroEscolhido)) {
    return numeroAleatorio();
} else {
    listaNumeroSorteados.push(numeroEscolhido);
    console.log(listaNumeroSorteados);
    return numeroEscolhido;
}
}

function reiniciarJogo() {
    numeroSecreto = numeroAleatorio();
    limparCampo();
    tentativas = 1;
    textoNaTela('h1', 'jogo do número secreto');
    textoNaTela('p', 'digite um número de 1 a 10;');
    document.getElementById('reiniciar').setAttribute('disabled', true);
}