let listaDeNumerosSorteados = [];
let numeroLimite = 10;
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;


function exibirTextoNaTela(tag, texto){

let campo = document.querySelector(tag);
campo.innerHTML = texto;
responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate:1.2});

}

function exibirMensagensInicial(){

exibirTextoNaTela('h1', 'Jogo do lince secreto');
exibirTextoNaTela('p', ' escolha um numero de 1 a 10');
}

exibirMensagensInicial();


function verificarChute() {
    let chute = document.querySelector('input').value;

    if (chute == numeroSecreto){
      exibirTextoNaTela('h1', 'acertou')
      let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
      let mensagemTentativas = `voce descobriu o brasil com ${tentativas} ${palavraTentativa}!`;
      exibirTextoNaTela('p' , mensagemTentativas );

     document.getElementById('reiniciar').removeAttribute('disabled');

    } else {
    if ( chute > numeroSecreto) {

      exibirTextoNaTela('p', 'o numero secreto é menor');

    } else {

      exibirTextoNaTela('p', ' o numero secreto é maior');
    }
    
    tentativas++;
    limparCampo();

    }

  
}

function gerarNumeroAleatorio() {
   let nummeroEscolhido = parseInt(Math.random() * 10 + 1 );
   let qualtidadeElementosNaLista = listaDeNumerosSorteados.length;

   if (qualtidadeElementosNaLista ==  3){
    
      listaDeNumerosSorteados = []
   }


   if (listaDeNumerosSorteados.includes(nummeroEscolhido)) {
       return gerarNumeroAleatorio();
   } else {

    listaDeNumerosSorteados.push(nummeroEscolhido);
    console.log(listaDeNumerosSorteados)
    return nummeroEscolhido;
   }

}

function limparCampo(){
chute = document.querySelector('input');
chute.value = '';

}

function reiniciarJogos(){

  numeroSecreto = gerarNumeroAleatorio();
  limparCampo();
  tentativas = 1;
  exibirMensagensInicial();
  document.getElementById('reiniciar').setAttribute('disabled', true);
}