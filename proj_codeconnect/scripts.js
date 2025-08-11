const uploadBtn = document.getElementById("upload-btn");
const inputUpload = document.getElementById("image-upload");

uploadBtn.addEventListener("click", () => {
  inputUpload.click();
});

function lerConteudoDoArquivo(arquivo) {
  //Função para receber o arquivo
  return new Promise((resolve, reject) => {
    //Uma promessa representa a eventual conclusão (ou falha) de uma operação assíncrona e seu valor resultante.
    const leitor = new FileReader(); //Iniciando um leitor de arquivo
    leitor.onload = () => {
      //Quando carregar o arquivo
      resolve({ url: leitor.result, nome: arquivo.name }); //Ele retorna o arquivo e o nome
    };

    leitor.onerror = () => {
      //Quando não carrega o arquivo
      reject(`Erro na leitura do arquivo ${arquivo.name}`); //Ele retorna uma mensagem de erro
    };

    leitor.readAsDataURL(arquivo); //Ler o conteúdo do arquivo
  });
}

const imagemPrincipal = document.querySelector(".main-imagem");
const nomeDaImagem = document.querySelector(".container-imagem-nome p");

inputUpload.addEventListener("change", async (evento) => {
  //Quando o input tiver um mudança
  const arquivo = evento.target.files[0]; //Ele vai entrar dentro do evento, e pegar o arquivo que vai ser enviado

  if (arquivo) {
    try {
      const conteudoDoArquivo = await lerConteudoDoArquivo(arquivo);
      imagemPrincipal.src = conteudoDoArquivo.url;
      nomeDaImagem.textContent = conteudoDoArquivo.nome;
    } catch (erro) {
      console.error("Erro na leitura do arquivo");
    }
  }
});

const inputTags = document.getElementById("input-tags");
const listaTags = document.getElementById("lista-tags");

listaTags.addEventListener("click", (evento) => {
  if (evento.target.classList.contains("remove-tag")) {
    //Aqui seleciona a classe
    const tagQueQueroRemover = evento.target.parentElement; //Aqui informo que será um elemento parente
    listaTags.removeChild(tagQueQueroRemover); //Aqui Remove
  }
});

const tagsDisponiveis = [
  //Cria as tags disponiveis
  "Front-end",
  "Back-end",
  "Full-stack",
  "Programação",
  "HTML",
  "CSS",
  "JavaScript",
  "Python",
  "C++",
  "C#",
  "TypeScript",
  "Java",
  "Data Science",
  "JSON",
  "SQL",
];

async function verificarTagsDisponiveis(tagTexto) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(tagsDisponiveis.includes(tagTexto));
    }, 1000);
  });
}

inputTags.addEventListener("keypress", async (evento) => {
  if (evento.key === "Enter") {
    evento.preventDefault();
    const tagTexto = inputTags.value.trim(); //"trim()" excluir os espaços em branco de antes e depois dos texto
    if (tagTexto !== "") {
      try {
        const tagExiste = await verificarTagsDisponiveis(tagTexto);
        if (tagExiste) {
          const tagNova = document.createElement("li");
          tagNova.innerHTML = `<p>${tagTexto}</p> <img src="./img/close-black.svg" class="remove-tag">`;
          listaTags.appendChild(tagNova);
          inputTags.value = "";
        } else {
          alert("Tag não foi encontrada.");
        }
      } catch (error) {
        console.error("Erro ao verificar a exitência da tag.");
        alert("Erro ao verificar a exitência da tag. Verificar o console.");
      }
    }
  }
});



async function publicarProjeto(nomeDoProjeto, descricaoDoProjeto, tagsProjeto) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const deuCerto = Math.random() > 0.5;

      if (deuCerto) {
        resolve("Projeto publicado com sucesso.")
      } else {
        reject("Erro ao publicar o projeto.")
      }
    }, 2000)
  })
}

const botaoPublicar = document.querySelector(".botao-publicar");

botaoPublicar.addEventListener("click", async (evento) => {
  evento.preventDefault();

  const nomeDoProjeto = document.getElementById("nome").value;
  const descricaoDoProjeto = document.getElementById("descricao").value;
  const tagsProjeto = Array.from(listaTags.querySelectorAll("p"))//Aqui ele vai percorrer a lista, e trazer todos os elementos do tipo "p"
  .map((tag) => tag.textContent //Aqui ele vai pegar dos elementos "p", apenas o conteúdo textual
  );

  try {
    const resultado = await publicarProjeto(nomeDoProjeto, descricaoDoProjeto, tagsProjeto);
    console.log(resultado);
    alert("Deu tudo certo!")
  } catch (error) {
      console.log("Deu errado: ", error)
      alert("Deu tudo errado!");
  }

});

const botaoDescartar = document.querySelector(".botao-descartar");

botaoDescartar.addEventListener("click", (evento) => {
  evento.preventDefault();

  const formulario = document.querySelector("form");
  formulario.reset();

  imagemPrincipal.src = "./img/imagem1.png";
  nomeDaImagem.textContent = "image_projeto.png";

  listaTags.innerHTML = "";
})