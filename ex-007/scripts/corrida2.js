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

// ==========================================================================
// Missão 2: As Regras e os Erros
// ==========================================================================

// Os elementos de que vamos precisar
const form = document.querySelector("#inscricao");
const campoNome = document.querySelector("#nome");
const campoEmail = document.querySelector("#email");
const campoIdade = document.querySelector("#idade");
const campoPercurso = document.querySelector("#percurso");
const campoTelefone = document.querySelector("#telefone");
const campoRegulamento = document.querySelector("#regulamento");
const preco = document.querySelector("#preco");
const mensagem = document.querySelector("#mensagem");
const listaInscritos = document.querySelector("#lista-inscritos");
const semInscritos = document.querySelector("#sem-inscritos");

// Os seis campos, pela ordem do formulário
const camposValidados = [
  campoNome,
  campoEmail,
  campoIdade,
  campoPercurso,
  campoTelefone,
  campoRegulamento,
];

// Uma função por regra: devolvem a mensagem de erro, ou "" se estiver certo

function validarNome(valor) {
  if (valor.trim().length < 3) {
    return "Escrevam o nome (pelo menos 3 letras).";
  }
  return "";
}

function validarEmail(valor) {
  if (valor.trim() === "") {
    return "Escrevam o e-mail.";
  }
  const arroba = valor.indexOf("@");
  if (valor.includes(" ") || arroba < 1 || arroba === valor.length - 1) {
    return "Escrevam um e-mail como ana@exemplo.cv.";
  }
  return "";
}

function validarIdade(valor) {
  const numero = Number(valor);
  if (
    !Number.isInteger(numero) ||
    numero < IDADE_MINIMA ||
    numero > IDADE_MAXIMA
  ) {
    return "A idade tem de ser um número inteiro de 10 a 80.";
  }
  return "";
}

function validarPercurso(percurso, idade) {
  if (percurso === "") {
    return "Escolham o percurso.";
  }
  // Só dá este erro se a idade estiver certa (a idade errada tem o seu erro)
  if (
    percurso === "10 km" &&
    validarIdade(idade) === "" &&
    Number(idade) < IDADE_MINIMA_10KM
  ) {
    return "O percurso de 10 km é só a partir dos 16 anos.";
  }
  return "";
}

function validarTelefone(valor) {
  const texto = valor.trim();
  if (texto.length !== 7) {
    return "O telefone tem de ter 7 algarismos.";
  }
  for (const caracter of texto) {
    if (caracter < "0" || caracter > "9") {
      return "O telefone só pode ter algarismos.";
    }
  }
  return "";
}

function validarRegulamento(marcado) {
  if (!marcado) {
    return "Para se inscreverem, têm de aceitar o regulamento.";
  }
  return "";
}

// Escolhe a regra pelo id do campo, mostra o erro e devolve true se estiver certo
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
      erro = validarIdade(campo.value);
      break;
    case "percurso":
      erro = validarPercurso(campo.value, campoIdade.value);
      break;
    case "telefone":
      erro = validarTelefone(campo.value);
      break;
    case "regulamento":
      erro = validarRegulamento(campo.checked);
      break;
  }

  document.querySelector(`#erro-${campo.id}`).textContent = erro;

  if (erro !== "") {
    campo.setAttribute("aria-invalid", "true");
    return false;
  }
  campo.removeAttribute("aria-invalid");
  return true;
}

// ==========================================================================
// Missão 3: Enquanto Escrevem
// ==========================================================================

function calcularPreco(percurso, idade) {
  const precoBase = PRECOS[percurso];
  if (Number(idade) < IDADE_MEIO_PRECO) {
    return precoBase / 2;
  }
  return precoBase;
}

function atualizarPreco() {
  if (campoPercurso.value === "" || validarIdade(campoIdade.value) !== "") {
    preco.textContent = "—";
    return;
  }
  preco.textContent = calcularPreco(campoPercurso.value, campoIdade.value);
}

for (const campo of camposValidados) {
  // Ao sair do campo, valida
  campo.addEventListener("blur", () => {
    validarCampo(campo);
  });

  // Ao escrever num campo que já tem erro, valida outra vez
  campo.addEventListener("input", () => {
    if (campo.getAttribute("aria-invalid") === "true") {
      validarCampo(campo);
    }
  });
}

// A idade muda a regra do percurso
campoIdade.addEventListener("input", () => {
  if (campoPercurso.getAttribute("aria-invalid") === "true") {
    validarCampo(campoPercurso);
  }
  atualizarPreco();
});

campoPercurso.addEventListener("input", atualizarPreco);

// Quando a página abre
atualizarPreco();

// ==========================================================================
// Missão 4: A Lista de Inscritos
// ==========================================================================

function inscrever() {
  const inscrito = {
    dorsal: proximoDorsal,
    nome: campoNome.value.trim(),
    email: campoEmail.value.trim(),
    idade: Number(campoIdade.value),
    percurso: campoPercurso.value,
    telefone: campoTelefone.value.trim(),
    preco: calcularPreco(campoPercurso.value, campoIdade.value),
  };

  inscritos.push(inscrito);
  proximoDorsal += 1;

  desenharInscritos();
  mensagem.textContent = `Inscrição feita! ${inscrito.nome} tem o dorsal ${inscrito.dorsal}.`;
  form.reset();
  atualizarPreco();
}

function desenharInscritos() {
  listaInscritos.textContent = "";

  for (const inscrito of inscritos) {
    const item = document.createElement("li");

    const texto = document.createElement("span");
    texto.textContent = `Dorsal ${inscrito.dorsal}: ${inscrito.nome}, ${inscrito.percurso} (${inscrito.preco} escudos)`;

    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "botao botao-secundario";
    botao.textContent = "Remover";
    botao.setAttribute(
      "aria-label",
      `Remover a inscrição de ${inscrito.nome}`,
    );
    botao.addEventListener("click", () => {
      const posicao = inscritos.indexOf(inscrito);
      inscritos.splice(posicao, 1);
      mensagem.textContent = `A inscrição de ${inscrito.nome} foi removida.`;
      desenharInscritos();
    });

    item.append(texto, botao);
    listaInscritos.append(item);
  }

  // A frase só aparece com a lista vazia
  semInscritos.hidden = inscritos.length > 0;
}

// O envio do formulário
form.addEventListener("submit", (evento) => {
  evento.preventDefault();
  mensagem.textContent = "";

  let primeiroErro = null;

  // Valida todos os campos (sem parar no primeiro erro)
  for (const campo of camposValidados) {
    const certo = validarCampo(campo);
    if (!certo && primeiroErro === null) {
      primeiroErro = campo;
    }
  }

  if (primeiroErro !== null) {
    primeiroErro.focus();
    return;
  }

  inscrever();
});

desenharInscritos();
