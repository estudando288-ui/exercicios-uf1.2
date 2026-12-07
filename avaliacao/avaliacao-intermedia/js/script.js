// ==========================================================================
// Avaliação Intermédia: Inscrição no Passeio à Cidade Velha
// Nome do formando: Keven Duarte(Estudando-288)
// ==========================================================================

// Já está feita: devolve a data de hoje no formato do campo de data
// ("2026-12-01"). As datas neste formato comparam-se como texto:
// "2026-11-30" < "2026-12-01" dá true.
function hojeEmTexto() {
  return new Date().toISOString().slice(0, 10);
}

// A partir daqui, o código é vosso.

//
const MAXIMO_PESSOA = 10;
const MAXIMO_COMENTARIOS = 200;
const PRECO_ADULTO = 2500;
const PRECO_CRIANCA = 1500;
const PESSOAS_PARA_DESCONTO = 5;
const DESCONTO = 0.1;

const form = document.querySelector("#formulario");
// Inputs do formulário
const nome = document.querySelector("#nome");
const email = document.querySelector("#email");
const telefone = document.querySelector("#telefone");
const data = document.querySelector("#data");
const adultos = document.querySelector("#adultos");
const criancas = document.querySelector("#criancas");
const encontro = document.querySelector("#encontro");
const comentarios = document.querySelector("#comentarios");
const termos = document.querySelector("#termos");

// Elementos de erro
const erroNome = document.querySelector("#erro-nome");
const erroEmail = document.querySelector("#erro-email");
const erroTelefone = document.querySelector("#erro-telefone");
const erroData = document.querySelector("#erro-data");
const erroAdultos = document.querySelector("#erro-adultos");
const erroCriancas = document.querySelector("#erro-criancas");
const erroEncontro = document.querySelector("#erro-encontro");
const erroTermos = document.querySelector("#erro-termos");

// Elementos restante
const totalPreco = document.querySelector("#total");
const contador = document.querySelector("#contador");
const mensagem = document.querySelector("#mensagem");
const listaInscricoes = document.querySelector("#lista-inscricoes");
const semInscricoes = document.querySelector("#sem-inscricoes");

// Array inscrições
const inscricoes = [];
let proximoId = 1;

// --------------------------------------------------------------------------
// --------------------------------------------------------------------------

// Verifica se o campo está vazio
function verVazio(campo) {
  return campo === "";
}

// Validar Nome
function validarNome(nome) {
  if (nome.trim().length < 3) {
    return "Escreve um nome válido com pelo menos 3 letras.";
  }
  return "";
}

// Validar Email
function validarEmail(valor) {
  if (verVazio(valor)) {
    return "O email é obrigatório.";
  }
  const arroba = valor.indexOf("@");
  // O ponto tem de vir depois do @
  const ponto = valor.indexOf(".", arroba + 1);

  if (
    valor.includes(" ") ||
    arroba < 1 || // pelo menos 1 carácter antes do @
    ponto === -1 || // tem de haver um ponto depois do @
    ponto < arroba + 2 || // pelo menos 1 carácter entre o @ e o ponto
    ponto === valor.length - 1 // pelo menos 1 carácter depois do ponto
  ) {
    return "Escrevam um e-mail como exemplo@exemplos.cv.";
  }
  return "";
}

// Validar Telefone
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

// Validar Data
function validarData(data) {
  if (verVazio(data)) {
    return "A data é obrigatória.";
  }
  if (data < hojeEmTexto()) {
    return "Escolha uma data válida (ou ranja um makina di tempu).";
  }
  return "";
}

// Validar Pessoa Adulta
function validarAdulto(valor) {
  if (verVazio(valor.trim())) {
    return "Introduza o número de adultos.";
  }
  const numero = Number(valor);
  if (!Number.isInteger(numero)) {
    return "Introduza um valor inteiro.";
  }
  if (numero < 1 || numero > MAXIMO_PESSOA) {
    return "Escreva um número válido de 1 a 10.";
  }
  return "";
}

// Validar Crianças (precisa dos adultos para o limite do total)
function validarCriancas(valor, totalAdultos) {
  if (verVazio(valor.trim())) {
    return "Introduza o número de crianças (0 se não houver).";
  }
  const numero = Number(valor);
  if (!Number.isInteger(numero)) {
    return "Introduza um número inteiro.";
  }
  if (numero < 0 || numero > MAXIMO_PESSOA) {
    return "Escreva um número válido de 0 a 10.";
  }
  if (numero + Number(totalAdultos) > MAXIMO_PESSOA) {
    return "O total de pessoas não pode passar de 10.";
  }
  return "";
}

// Validar Ponto de Encontro
function validarPontoEncontro(local) {
  if (verVazio(local)) {
    return "Tem de escolher um local.";
  }
  return "";
}

// Validar Termo
function validarTermo(marcado) {
  if (!marcado) {
    return "Tem de aceitar as condições do passeio.";
  }
  return "";
}

// --------------------------------------------------------------------------
// --------------------------------------------------------------------------

// Lista dos campos, pela ordem do formulário
const campos = [
  { campo: nome, paragrafo: erroNome, validar: validarNome },
  { campo: email, paragrafo: erroEmail, validar: validarEmail },
  { campo: telefone, paragrafo: erroTelefone, validar: validarTelefone },
  { campo: data, paragrafo: erroData, validar: validarData },
  { campo: adultos, paragrafo: erroAdultos, validar: validarAdulto },
  {
    campo: criancas,
    paragrafo: erroCriancas,
    validar: (valor) => validarCriancas(valor, adultos.value),
  },
  { campo: encontro, paragrafo: erroEncontro, validar: validarPontoEncontro },
  { campo: termos, paragrafo: erroTermos, validar: validarTermo }
];

// A caixa de condições usa "checked" em vez de "value"
function lerValor(campo) {
  return campo.type === "checkbox" ? campo.checked : campo.value;
}

// Valida o campo, mostra (ou apaga) o erro e devolve true se estiver certo
function mostrarErro(campo, paragrafo, funcaoValidar) {
  const erro = funcaoValidar(lerValor(campo));
  paragrafo.textContent = erro;

  if (erro === "") {
    campo.removeAttribute("aria-invalid");
  } else {
    campo.setAttribute("aria-invalid", "true");
  }
  return erro === "";
}

function temErro(campo) {
  return campo.getAttribute("aria-invalid") === "true";
}

// Valida todos os campos e põe o foco no primeiro errado
function validarFormulario() {
  let primeiroErrado = null;

  for (const item of campos) {
    const certo = mostrarErro(item.campo, item.paragrafo, item.validar);
    if (!certo && primeiroErrado === null) {
      primeiroErrado = item.campo;
    }
  }

  if (primeiroErrado !== null) {
    primeiroErrado.focus();
    return false;
  }
  return true;
}

// --------------------------------------------------------------------------
// --------------------------------------------------------------------------

// Devolve o total em escudos, ou null se os números não forem válidos
function calcularTotal() {
  const adultosCertos = validarAdulto(adultos.value) === "";
  const criancasCertas = validarCriancas(criancas.value, adultos.value) === "";

  if (!adultosCertos || !criancasCertas) {
    return null;
  }

  const numAdultos = Number(adultos.value);
  const numCriancas = Number(criancas.value);
  let total = numAdultos * PRECO_ADULTO + numCriancas * PRECO_CRIANCA;

  if (numAdultos + numCriancas >= PESSOAS_PARA_DESCONTO) {
    total = total * (1 - DESCONTO);
  }
  return Math.round(total);
}

function atualizarTotal() {
  const total = calcularTotal();
  totalPreco.textContent = total === null ? "—" : total;
}

function atualizarContador() {
  contador.textContent = `${comentarios.value.length}/${MAXIMO_COMENTARIOS} caracteres`;
}

// --------------------------------------------------------------------------
// --------------------------------------------------------------------------

//
function formatarData(texto) {
  const [ano, mes, dia] = texto.split("-");
  return `${dia}/${mes}/${ano}`;
}

function criarItem(inscricao) {
  const item = document.createElement("li");

  // 
  const texto = document.createElement("span");
  const pessoas = inscricao.adultos + inscricao.criancas;
  texto.textContent =
    `${inscricao.nome} · ${pessoas} pessoa(s) · ` +
    `${formatarData(inscricao.data)} · ${inscricao.encontro} · ` +
    `${inscricao.total} escudos`;

  const botao = document.createElement("button");
  botao.type = "button";
  botao.className = "botao-remover";
  botao.textContent = "Remover";
  botao.setAttribute("aria-label", `Remover a inscrição de ${inscricao.nome}`);
  botao.addEventListener("click", () => {
    removerInscricao(inscricao.id);
  });

  item.append(texto, botao);
  return item;
}

function desenharLista() {
  listaInscricoes.replaceChildren();

  for (const inscricao of inscricoes) {
    listaInscricoes.append(criarItem(inscricao));
  }

  // A frase só aparece quando a lista está vazia
  semInscricoes.hidden = inscricoes.length > 0;
}

function removerInscricao(id) {
  const posicao = inscricoes.findIndex((inscricao) => inscricao.id === id);
  if (posicao !== -1) {
    inscricoes.splice(posicao, 1);
  }
  desenharLista();
}

function criarInscricao() {
  return {
    id: proximoId++,
    nome: nome.value.trim(),
    email: email.value,
    telefone: telefone.value,
    data: data.value,
    adultos: Number(adultos.value),
    criancas: Number(criancas.value),
    encontro: encontro.value,
    comentarios: comentarios.value,
    total: calcularTotal(),
  };
}

// --------------------------------------------------------------------------
// --------------------------------------------------------------------------

form.addEventListener("submit", (evento) => {
  // O formulário nunca é enviado: é o nosso código que decide o que fazer
  evento.preventDefault();
  mensagem.textContent = "";

  if (!validarFormulario()) {
    return;
  }

  const inscricao = criarInscricao();
  inscricoes.push(inscricao);
  desenharLista();

  mensagem.textContent = `Obrigado, ${inscricao.nome}! A inscrição foi registada.`;

  form.reset();
  atualizarTotal();
  atualizarContador();
});

for (const item of campos) {
  // Ao sair do campo: validar e mostrar o erro
  item.campo.addEventListener("blur", () => {
    mostrarErro(item.campo, item.paragrafo, item.validar);
  });

  // Enquanto escrevem: só revalida se o campo já tem erro
  item.campo.addEventListener("input", () => {
    if (temErro(item.campo)) {
      mostrarErro(item.campo, item.paragrafo, item.validar);
    }
  });
}

// Adultos e crianças dependem um do outro (limite de 10 pessoas):
// se mudam os adultos, o erro das crianças pode aparecer ou desaparecer
adultos.addEventListener("input", () => {
  if (temErro(criancas)) {
    mostrarErro(criancas, erroCriancas, (valor) =>
      validarCriancas(valor, adultos.value),
    );
  }
});

// O preço atualiza-se sempre que mudam os adultos ou as crianças
adultos.addEventListener("input", atualizarTotal);
criancas.addEventListener("input", atualizarTotal);

// O contador atualiza-se enquanto escrevem os comentários
comentarios.addEventListener("input", atualizarContador);

// Estado inicial da página
atualizarTotal();
atualizarContador();
desenharLista();
