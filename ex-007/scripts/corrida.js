// ==========================================================================
// Ficha 7: As Inscrições na Corrida da Baía
// ==========================================================================

const IDADE_MINIMA = 10;
const IDADE_MAXIMA = 80;
const IDADE_MINIMA_10KM = 16; // o percurso de 10 km é só a partir desta idade
const IDADE_MEIO_PRECO = 18; // abaixo desta idade, paga-se metade

// O preço de cada percurso, em escudos (a chave é o value da <option>)
const PRECOS = {
  "5 km": 300,
  "10 km": 500,
};

const inscritos = []; // as inscrições feitas, pela ordem
let proximoDorsal = 101; // o número do dorsal da próxima inscrição

// Escrevam o vosso código por baixo desta linha
//Constante com os elementos do formulário
const form = document.querySelector("#inscricao");
const nome = document.querySelector("#nome");
const email = document.querySelector("#email");
const idade = document.querySelector("#idade");
const percurso = document.querySelector("#percurso");
const telefone = document.querySelector("#telefone");
const regulamento = document.querySelector("#regulamento");
const preco = document.querySelector("#preco");
const mensagem = document.querySelector("#mensagem");
const listaInscritos = document.querySelector("#lista-inscritos");
const semInscritos = document.querySelector("#sem-inscritos");

//array camposValidados
const camposValidados = [nome, email, idade, percurso, telefone, regulamento];

//Validar nome
function validarNome(valor) {
  //valor = nome.value.trim()

  if (valor.trim().length < 3) {
    return "Escrevam o nome (pelo menos 3 letras)";
  }
  return "";
}

//Validar email
function validarEmail(valor) {
  //valor = email.value
  if (valor.trim() === "") {
    return "O email é obrigatório.";
  }
  const arroba = valor.indexOf("@");
  const ponto = valor.indexOf(".", arroba + 1);

  if (
    valor.includes(" ") ||
    arroba < 1 ||
    ponto === -1 ||
    ponto < arroba + 2 ||
    ponto === valor.length - 1
  ) {
    return "Escrevam um e-mail como exemplo@exemplos.otustilu.";
  }
  return "";
}

//Validar idade
function validarIdade(valor) {
  valor = Number(valor);
  if (
    !Number.isInteger(valor) ||
    valor < IDADE_MINIMA ||
    valor > IDADE_MAXIMA
  ) {
    return "A idade tem de ser um número inteiro de 10 a 80.";
  }
  return "";
}

//Validar Percurso
function validarPercurso(percurso, valor) {
  const idade = validarIdade(valor);

  if (idade !== "") {
    return idade;
  }

  if (percurso === "") {
    return "Escolham o percurso.";
  }

  if (percurso === "10 km" && Number(valor) < IDADE_MINIMA_10KM) {
    return "O percurso de 10 km é só a partir dos 16 anos.";
  }

  return "";
}

//Validar Telefone
function validarTelefone(valor) {
  const telefone = valor.trim();
  if (telefone.length !== 7) {
    return "O telefone tem de ter 7 algarismos.";
  }
  for (const numero of telefone) {
    if (numero < "0" || numero > "9") {
      return "O telefone só pode ter algarismos.";
    }
  }
  return "";
}

//Validar Regulamento
function validarRegulamento(marcado) {
  if (!marcado) {
    return "Para se inscreverem, têm de aceitar o regulamento.";
  }
  return "";
}

//Validar Campo
function validarCampo(campo) {
  let erro = "";

  switch (campo.id) {
    case "nome":
      erro = validarNome(campo.value);
      break;

    case "email":
      erro = validarEmail(campo.value);
      break;

    case "idade":
      erro = validarIdade(Number(campo.value));
      break;

    case "telefone":
      erro = validarTelefone(campo.value);
      break;

    case "percurso":
      erro = validarPercurso(campo.value, Number(idade.value));
      break;

    case "regulamento":
      erro = validarRegulamento(campo.checked);
      break;
  }

  // Encontrar o parágrafo de erro correspondente
  const mensagemErro = document.querySelector(`#erro-${campo.id}`);

  mensagemErro.textContent = erro;

  // Atualizar o atributo aria-invalid
  if (erro !== "") {
    campo.setAttribute("aria-invalid", "true");
    return false;
  } else {
    campo.removeAttribute("aria-invalid");
    return true;
  }
}

//Escuta de evento
form.addEventListener("submit", (evento) => {
  evento.preventDefault();
  mensagem.textContent = "";

  let primeiroErro = null;

  for (const campo of camposValidados) {
    const certo = validarCampo(campo);
    if (!certo && primeiroErro === null) {
      primeiroErro = campo;
    }
  }

  if (primeiroErro !== null) {
    primeiroErro.focus();
  }
});
