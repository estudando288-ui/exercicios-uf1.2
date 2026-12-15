// ==========================================================================
// Desafio Bónus: Criar uma Conta
// ==========================================================================

const MINIMO_CARACTERES = 8; // o tamanho mínimo da palavra-passe

// Escrevam o vosso código por baixo desta linha

const formulario = document.querySelector("#conta");
const campoUtilizador = document.querySelector("#utilizador");
const campoSenha = document.querySelector("#senha");
const campoConfirmacao = document.querySelector("#confirmacao");
const botaoMostrar = document.querySelector("#mostrar");
const mensagem = document.querySelector("#mensagem");

const erroUtilizador = document.querySelector("#erro-utilizador");
const erroSenha = document.querySelector("#erro-senha");
const erroConfirmacao = document.querySelector("#erro-confirmacao");

function temMaiuscula(texto) {
  for (const caracter of texto) {
    if (caracter >= "A" && caracter <= "Z") {
      return true;
    }
  }
  return false;
}

function temAlgarismo(texto) {
  for (const caracter of texto) {
    if (caracter >= "0" && caracter <= "9") {
      return true;
    }
  }
  return false;
}

function temTamanhoMinimo(texto) {
  return texto.length >= MINIMO_CARACTERES;
}
//regra di validasom
const regras = [
  { id: "regra-tamanho", cumprida: temTamanhoMinimo },
  { id: "regra-maiuscula", cumprida: temMaiuscula },
  { id: "regra-algarismo", cumprida: temAlgarismo },
];

function atualizarRegras() {
  for (const regra of regras) {
    const item = document.querySelector("#" + regra.id);
    const estado = item.querySelector(".estado");
    const cumprida = regra.cumprida(campoSenha.value);

    item.classList.toggle("cumprida", cumprida);
    estado.textContent = cumprida ? "Cumprida:" : "Falta:";
  }
}

function senhaCumpreTudo() {
  return regras.every((regra) => regra.cumprida(campoSenha.value));
}

campoSenha.addEventListener("input", atualizarRegras);


function esconderSenha() {
  campoSenha.type = "password";
  botaoMostrar.textContent = "Mostrar";
  botaoMostrar.setAttribute("aria-pressed", "false");
}

function mostrarSenha() {
  campoSenha.type = "text";
  botaoMostrar.textContent = "Esconder";
  botaoMostrar.setAttribute("aria-pressed", "true");
}

botaoMostrar.addEventListener("click", function () {
  if (campoSenha.type === "password") {
    mostrarSenha();
  } else {
    esconderSenha();
  }
});


function mostrarErro(campo, paragrafo, texto) {
  paragrafo.textContent = texto;
  campo.setAttribute("aria-invalid", texto === "" ? "false" : "true");
}

function limparErros() {
  mostrarErro(campoUtilizador, erroUtilizador, "");
  mostrarErro(campoSenha, erroSenha, "");
  mostrarErro(campoConfirmacao, erroConfirmacao, "");
}


formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();

  limparErros();
  mensagem.textContent = "";

  let primeiroErrado = null;


  const utilizador = campoUtilizador.value;
  if (utilizador.length < 3 || utilizador.length > 15) {
    mostrarErro(
      campoUtilizador,
      erroUtilizador,
      "O nome de utilizador tem de ter entre 3 e 15 caracteres.",
    );
    primeiroErrado = primeiroErrado || campoUtilizador;
  } else if (utilizador.includes(" ")) {
    mostrarErro(
      campoUtilizador,
      erroUtilizador,
      "O nome de utilizador não pode ter espaços.",
    );
    primeiroErrado = primeiroErrado || campoUtilizador;
  }


  if (!senhaCumpreTudo()) {
    mostrarErro(
      campoSenha,
      erroSenha,
      "A palavra-passe ainda não cumpre todas as regras.",
    );
    primeiroErrado = primeiroErrado || campoSenha;
  }


  if (campoConfirmacao.value !== campoSenha.value) {
    mostrarErro(
      campoConfirmacao,
      erroConfirmacao,
      "A repetição não é igual à palavra-passe.",
    );
    primeiroErrado = primeiroErrado || campoConfirmacao;
  }


  if (primeiroErrado !== null) {
    primeiroErrado.focus();
    return;
  }


  mensagem.textContent = "Conta criada para " + utilizador + ".";
  formulario.reset();
  limparErros();
  atualizarRegras();
  esconderSenha();
});
