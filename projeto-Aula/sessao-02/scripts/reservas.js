// ==========================================================================
// Aula 7 - Formulários e validação: as reservas do Café Morabeza
// Corre DEPOIS do script.js e partilha os nomes com ele (por isso os campos
// começam por "campo": assim não repetimos o "hora" do script.js).
// ==========================================================================

// --------------------------------------------------------------------------
// 1. Constantes e elementos do formulário
// --------------------------------------------------------------------------
const MAXIMO_PESSOAS = 8; // as regras do café ficam num só sítio
const PESSOAS_COM_SINAL = 5;
const SINAL_POR_PESSOA = 200;
const MAXIMO_OBSERVACOES = 150;

const formulario = document.querySelector("#reserva");
const campoNome = document.querySelector("#nome");
const campoTelefone = document.querySelector("#telefone");
const campoEmail = document.querySelector("#email");
const campoData = document.querySelector("#data");
const campoHora = document.querySelector("#hora");
const campoPessoas = document.querySelector("#pessoas");
const campoObservacoes = document.querySelector("#observacoes");
const campoAceito = document.querySelector("#aceito");

const textoSinal = document.querySelector("#sinal");
const contador = document.querySelector("#contador");
const mensagem = document.querySelector("#mensagem");
const listaReservas = document.querySelector("#lista-reservas");
const semReservas = document.querySelector("#sem-reservas");

// Os campos com regras, pela ordem do formulário (o foco vai para o 1.º errado)
const camposValidados = [campoNome, campoTelefone, campoEmail, campoData, campoHora, campoPessoas, campoAceito];

const reservas = []; // array de objetos: as reservas feitas

// --------------------------------------------------------------------------
// 2. As regras: UMA FUNÇÃO POR CAMPO
// Recebem o valor e devolvem a mensagem de erro, ou "" se estiver certo.
// Lembrem-se: o .value é SEMPRE texto (para a checkbox usa-se .checked).
// --------------------------------------------------------------------------
// toISOString() dá "2026-12-04T..."; slice(0, 10) fica com "2026-12-04" (aula 4)
function hojeEmTexto() {
  return new Date().toISOString().slice(0, 10);
}

function validarNome(valor) {
  if (valor.trim().length < 3) { // trim() tira os espaços; length conta as letras
    return "Escrevam o nome (pelo menos 3 letras).";
  }
  return "";
}

function validarTelefone(valor) {
  const telefone = valor.trim();
  if (telefone.length !== 7) {
    return "O telefone tem de ter 7 algarismos.";
  }
  for (const caracter of telefone) { // os textos também são listas (aula 4)
    if (caracter < "0" || caracter > "9") { // || = ou (aula 2)
      return "O telefone só pode ter algarismos.";
    }
  }
  return "";
}

// O e-mail é opcional: vazio está certo; escrito, tem de ter um @ no meio
function validarEmail(valor) {
  const email = valor.trim();
  if (email === "") {
    return "";
  }
  const arroba = email.indexOf("@"); // indexOf dá -1 se não existir
  if (email.includes(" ") || arroba < 1 || arroba === email.length - 1) {
    return "Escrevam um e-mail como ana@exemplo.cv, ou deixem o campo vazio.";
  }
  return "";
}

// Datas no formato "ano-mês-dia" comparam-se como texto
function validarData(valor) {
  if (valor === "") {
    return "Escolham o dia.";
  }
  if (valor < hojeEmTexto()) {
    return "Esse dia já passou: escolham hoje ou um dia a seguir.";
  }
  return "";
}

function validarHora(valor) {
  if (valor === "") { // a 1.ª opção do <select> tem value=""
    return "Escolham a hora.";
  }
  return "";
}

function validarPessoas(valor) {
  const pessoas = Number(valor); // converter texto em número (aula 1/2)
  if (!Number.isInteger(pessoas) || pessoas < 1 || pessoas > MAXIMO_PESSOAS) {
    return `Escrevam um número inteiro de 1 a ${MAXIMO_PESSOAS}.`;
  }
  return "";
}

function validarAceito(marcado) {
  if (!marcado) {
    return "Para reservar, têm de marcar esta caixa.";
  }
  return "";
}

// --------------------------------------------------------------------------
// 3. Mostrar os erros de forma ACESSÍVEL
// aria-invalid="true" avisa o leitor de ecrã; o erro fica no <p> ligado ao
// campo por aria-describedby; no fim, o foco vai para o 1.º campo errado.
// --------------------------------------------------------------------------
// switch (aula 2): escolhe a regra certa pelo id do campo
function erroDoCampo(campo) {
  switch (campo.id) {
    case "nome": return validarNome(campo.value);
    case "telefone": return validarTelefone(campo.value);
    case "email": return validarEmail(campo.value);
    case "data": return validarData(campo.value);
    case "hora": return validarHora(campo.value);
    case "pessoas": return validarPessoas(campo.value);
    case "aceito": return validarAceito(campo.checked);
    default: return "";
  }
}

// Valida um campo e mostra (ou apaga) o erro. Devolve true se estiver certo.
function validarCampo(campo) {
  const erro = erroDoCampo(campo);
  const paragrafoErro = document.querySelector(`#erro-${campo.id}`);
  paragrafoErro.textContent = erro; // textContent, nunca innerHTML

  if (erro === "") {
    campo.removeAttribute("aria-invalid");
    return true;
  }
  campo.setAttribute("aria-invalid", "true");
  return false;
}

// Valida tudo e põe o foco no 1.º errado. Devolve true se estiver tudo certo.
// Percorre TODOS os campos (não pára no 1.º erro) para mostrar todos os erros.
function validarFormulario() {
  let primeiroErrado = null;
  for (const campo of camposValidados) {
    const certo = validarCampo(campo);
    if (!certo && primeiroErrado === null) {
      primeiroErrado = campo;
    }
  }
  if (primeiroErrado !== null) {
    primeiroErrado.focus(); // quem usa só o teclado foca logo no erro
    return false;
  }
  return true;
}

// --------------------------------------------------------------------------
// 4. Enquanto escrevem: o sinal e o contador
// --------------------------------------------------------------------------
function calcularSinal(pessoas) {
  if (pessoas >= PESSOAS_COM_SINAL) {
    return pessoas * SINAL_POR_PESSOA;
  }
  return 0;
}

function atualizarSinal() {
  if (validarPessoas(campoPessoas.value) !== "") {
    textoSinal.textContent = "—"; // número errado: nunca mostrar NaN
    return;
  }
  textoSinal.textContent = calcularSinal(Number(campoPessoas.value));
}

function atualizarContador() {
  const caracteres = campoObservacoes.value.length;
  contador.textContent = `${caracteres}/${MAXIMO_OBSERVACOES} caracteres`;
}

// --------------------------------------------------------------------------
// 5. Guardar e mostrar as reservas
// --------------------------------------------------------------------------
// slice (aula 4): "2026-12-05" passa a "05/12/2026"
function formatarData(texto) {
  return `${texto.slice(8, 10)}/${texto.slice(5, 7)}/${texto.slice(0, 4)}`;
}

function criarItemReserva(reserva) {
  const item = document.createElement("li");

  const palavraPessoas = reserva.pessoas === 1 ? "pessoa" : "pessoas";
  const texto = document.createElement("span");
  texto.className = "reserva-texto";
  // O que o utilizador escreveu entra SEMPRE por textContent: nunca innerHTML
  // (senão alguém podia escrever HTML/JavaScript no nome e estragar a página)
  texto.textContent = `${formatarData(reserva.data)}, ${reserva.hora}: ${reserva.nome} (${reserva.pessoas} ${palavraPessoas})`;

  if (reserva.observacoes !== "") {
    const notas = document.createElement("small");
    notas.textContent = reserva.observacoes;
    texto.append(notas);
  }

  const botao = document.createElement("button");
  botao.type = "button";
  botao.className = "botao botao-secundario";
  botao.textContent = "Cancelar";
  botao.setAttribute("aria-label", `Cancelar a reserva de ${reserva.nome}`);
  botao.addEventListener("click", function () {
    cancelarReserva(reserva);
  });

  item.append(texto, botao);
  return item;
}

function desenharReservas() {
  listaReservas.innerHTML = "";
  for (const reserva of reservas) {
    listaReservas.append(criarItemReserva(reserva));
  }
  semReservas.hidden = reservas.length > 0;
}

function guardarReserva() {
  const pessoas = Number(campoPessoas.value);
  const reserva = { // um objeto com todos os dados da reserva
    nome: campoNome.value.trim(),
    telefone: campoTelefone.value.trim(),
    email: campoEmail.value.trim(),
    data: campoData.value,
    hora: campoHora.value,
    pessoas: pessoas,
    observacoes: campoObservacoes.value.trim(),
    sinal: calcularSinal(pessoas),
  };
  reservas.push(reserva);
  desenharReservas();

  mensagem.textContent = `Obrigado, ${reserva.nome}! A mesa fica reservada para ${formatarData(reserva.data)} às ${reserva.hora}.`;

  formulario.reset(); // os campos voltam ao que estava no HTML
  atualizarSinal();
  atualizarContador();
}

function cancelarReserva(reserva) {
  reservas.splice(reservas.indexOf(reserva), 1);
  mensagem.textContent = `A reserva de ${reserva.nome} foi cancelada.`;
  desenharReservas();
}

// --------------------------------------------------------------------------
// 6. Os eventos do formulário
// --------------------------------------------------------------------------
// submit: acontece quando carregam em "Reservar" (ou Enter num campo)
formulario.addEventListener("submit", function (evento) {
  evento.preventDefault(); // trava o envio: a página não recarrega nem perde dados
  mensagem.textContent = "";
  if (validarFormulario()) {
    guardarReserva();
  }
});

for (const campo of camposValidados) {
  // blur: ao SAIR do campo, valida-o
  campo.addEventListener("blur", function () {
    validarCampo(campo);
  });
  // input: se o campo já tem erro, volta a validar a cada letra,
  // para o erro desaparecer assim que o valor ficar certo
  campo.addEventListener("input", function () {
    if (campo.getAttribute("aria-invalid") === "true") {
      validarCampo(campo);
    }
  });
}

campoPessoas.addEventListener("input", atualizarSinal);
campoObservacoes.addEventListener("input", atualizarContador);

// Arranque da página
campoData.min = hojeEmTexto(); // o calendário já não mostra dias que passaram
atualizarSinal();
atualizarContador();
desenharReservas();
