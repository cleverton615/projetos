function sortear() {
  let quantidade = parseInt(document.getElementById("quantidade").value); //Já converte em INT e chama o valor do input
  let de = parseInt(document.getElementById("de").value); //Já converte em INT e chama o valor do input
  let ate = parseInt(document.getElementById("ate").value); //Já converte em INT e chama o valor do input

  if (de >= ate) { //Verifica se "de" >= "ate"
    alert(
      'Campo "Do número" deve ser inferior ao campo "Até o número. Verifique!'
    );
    return;
  }

  if (quantidade > (ate - de + 1)) { //Verifica se "quantidade" é suficiente para está entre "de" e "ate"
    alert(
      'Campo "Quantidade" deve ser menor ou igual ao intervalo informado no campo "Do número" até o campo "Até o número". Verifique!'
    );
    return;
  }

  let sorteados = []; //Cria um array para armazenar os números sorteados
  let numero;

  for (let i = 0; i < quantidade; i++) { //Inicia um loop de valor inserido em "quantidade"
    numero = obterNumeroAleatorio(de, ate);

    while (sorteados.includes(numero)) { //Enquanto o numero já estiver dentro do array, ele sortea outro
      numero = obterNumeroAleatorio(de, ate);
    }
    sorteados.push(numero);
  }

  let resultado = document.getElementById("resultado");
  resultado.innerHTML = `<label class="texto__paragrafo">Números sorteados: ${sorteados}</label>`;

  alterarStatusBotao();
}

function obterNumeroAleatorio(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function alterarStatusBotao() {//altera o status do botao
  let botao = document.getElementById("btn-reiniciar"); //chama o botao
  if (botao.classList.contains("container__botao-desabilitado")) { //se o botao tiver essa classe onde o desabilita
    botao.classList.remove("container__botao-desabilitado"); //remova a classe que o desabilita
    botao.classList.add("container__botao"); //adicone a classe que o habilita
  } else { //caso esteja com a classe que o habilita
    botao.classList.remove("container__botao"); //remova a classe que o habilita
    botao.classList.add("container__botao-desabilitado"); //adicione a classe que o desabilita
  }
}

function reiniciar() { //Função que reiniciar o jogo
  document.getElementById("quantidade").value = ""; //Ele vai remover o valor de "quantidade" e adicioanr vazio
  document.getElementById("de").value = ""; //Ele vai remover o valor de "de" e adicioanr vazio
  document.getElementById("ate").value = ""; //Ele vai remover o valor de "ate" e adicioanr vazio
  document.getElementById("resultado").innerHTML =
    '<label class="texto__paragrafo">Números sorteados:  nenhum até agora</label>'; // vai mudar o label do html para o padrão inicial
  alterarStatusBotao();
}
