// ==========================================================================
// Café Morabeza - o menu, o talão e os atalhos (aulas 1 a 6)
// As reservas estão no reservas.js (aula 7)
// ==========================================================================

// --------------------------------------------------------------------------
// 1. Selecionar elementos (AULA 5: DOM)
// O DOM é a "casa construída" a partir do HTML. getElementById procura pelo
// id; querySelector usa seletores do CSS (#id, .classe, tag).
// --------------------------------------------------------------------------
const titulo = document.getElementById("titulo");
const slogan = document.querySelector("#slogan");

// --------------------------------------------------------------------------
// 2. Mudar o texto (AULA 5)
// textContent escreve texto simples (seguro). innerHTML interpreta HTML:
// só se usa com texto NOSSO, nunca com o que o utilizador escreve.
// --------------------------------------------------------------------------
titulo.textContent = "Café Morabeza";
slogan.innerHTML = "O melhor <strong>café</strong> da Praia";

const numeroMesa = document.querySelector("#numero-mesa");
const NUMERO_MESA = 7; // AULA 1: const = valor que não muda (maiúsculas = regra fixa)
numeroMesa.textContent = NUMERO_MESA;

// --------------------------------------------------------------------------
// 3. Estamos abertos? (AULAS 2 e 5: operadores, if/else, classList, atributos)
// --------------------------------------------------------------------------
const estado = document.querySelector("#estado");
const selo = document.querySelector("#selo");

const hora = new Date().getHours(); // a hora do computador, de 0 a 23
const aberto = hora >= 7 && hora < 20; // AULA 2: comparação (>=, <) + lógico (&&) = boolean

if (aberto) {
  // Template literal (AULA 1): texto entre ` ` com variáveis em ${...}
  estado.textContent = `Estamos abertos: são ${hora}h e fechamos às 20h.`;
  estado.classList.add("aberto"); // classList.add liga uma classe do CSS
  selo.src = "imagens/aberto.svg"; // mudar um atributo
  selo.alt = "Aberto"; // o alt é o texto para quem não vê a imagem
} else {
  estado.textContent = `Estamos fechados: são ${hora}h e abrimos às 7h.`;
  estado.classList.add("fechado");
  selo.src = "imagens/fechado.svg";
  selo.alt = "Fechado";
}
selo.hidden = false; // tirar o atributo hidden: o selo aparece

// Operador ternário (AULA 2): condição ? se_verdade : se_falso
selo.setAttribute("title", aberto ? "Podem entrar!" : "Voltem amanhã!");

// --------------------------------------------------------------------------
// 4. O menu: um ARRAY DE OBJETOS (AULA 4) desenhado na página (AULA 5)
// Array = lista com ordem []; objeto = propriedades { chave: valor }
// --------------------------------------------------------------------------
const listaMenu = document.querySelector("#lista-menu");
const pesquisa = document.querySelector("#pesquisa");
const semResultados = document.querySelector("#sem-resultados");
const ajuda = document.querySelector("#ajuda");
const TEXTO_AJUDA = ajuda.textContent.trim(); // trim() tira espaços (aula 4)

const menu = [
  { codigo: "1", nome: "Café", preco: 80, disponivel: true },
  { codigo: "2", nome: "Capuccino", preco: 250, disponivel: true },
  { codigo: "3", nome: "Sumo de goiaba", preco: 150, disponivel: false },
  { codigo: "4", nome: "Pastel com diabo dentro", preco: 120, disponivel: true },
  { codigo: "5", nome: "Pudim de queijo", preco: 180, disponivel: true },
];

// FUNÇÃO (AULA 3) que CRIA elementos (AULA 5): createElement, append, className.
// O <li> fica fora da página até ser acrescentado com append.
function criarItemMenu(produto) {
  const item = document.createElement("li");
  item.className = "produto";

  const nome = document.createElement("span");
  nome.textContent = `${produto.codigo}. ${produto.nome}`; // ler propriedades: objeto.chave

  const preco = document.createElement("span");
  preco.className = "preco";
  preco.textContent = `${produto.preco} escudos`;
  item.append(nome, preco);

  if (!produto.disponivel) { // ! = não (AULA 2)
    item.classList.add("esgotado");
    const etiqueta = document.createElement("span");
    etiqueta.className = "etiqueta";
    etiqueta.textContent = "Esgotado";
    item.append(etiqueta);
  }

  // EVENTO click (AULA 6): o botão "lembra-se" do seu produto (closure)
  const botao = document.createElement("button");
  botao.type = "button"; // botão simples: não envia formulários
  botao.className = "botao";
  botao.textContent = "Pedir";
  botao.disabled = !produto.disponivel; // desligado se esgotado
  botao.addEventListener("click", function () {
    pedir(produto.codigo, 1);
  });
  item.append(botao);

  // EVENTOS DO RATO (AULA 6): mouseenter / mouseleave
  item.addEventListener("mouseenter", function () {
    item.classList.add("destaque");
    ajuda.textContent = produto.disponivel
      ? `Carreguem em ${produto.codigo} para pedir ${produto.nome}.`
      : `O ${produto.nome} está esgotado.`;
  });
  item.addEventListener("mouseleave", function () {
    item.classList.remove("destaque");
    ajuda.textContent = TEXTO_AJUDA;
  });

  return item; // AULA 3: return devolve o resultado
}

// Desenha só os produtos que têm o texto da pesquisa no nome.
// Regra da aula 5: os DADOS (array) mandam; a página desenha-se a partir deles.
function desenharMenu() {
  listaMenu.innerHTML = ""; // apaga o que lá estava
  ajuda.textContent = TEXTO_AJUDA;

  const procura = pesquisa.value.trim().toLowerCase();
  // filter (AULA 4) com arrow function (AULA 3): fica só com os que servem
  const visiveis = menu.filter((produto) =>
    produto.nome.toLowerCase().includes(procura),
  );

  for (const produto of visiveis) { // for...of (AULA 4)
    listaMenu.append(criarItemMenu(produto));
  }

  semResultados.textContent = `Não há nenhum produto com "${pesquisa.value.trim()}".`;
  semResultados.hidden = visiveis.length > 0;
}
desenharMenu();

// --------------------------------------------------------------------------
// 5. Procurar, esgotar e tirar do menu (AULA 4: find, splice, indexOf)
// --------------------------------------------------------------------------
// find devolve o 1.º que serve, ou undefined se não houver nenhum
function procurarProduto(codigo) {
  return menu.find((produto) => produto.codigo === codigo); // === compara tipo e valor
}

function esgotar(codigo) {
  const produto = procurarProduto(codigo);
  if (produto === undefined) {
    console.log(`O código "${codigo}" não existe.`);
    return; // sai da função
  }
  produto.disponivel = false; // mudar uma propriedade
  desenharMenu(); // 1.º mudar o array, 2.º desenhar outra vez
}

function tirarDoMenu(codigo) {
  const produto = procurarProduto(codigo);
  if (produto === undefined) {
    console.log(`O código "${codigo}" não existe.`);
    return;
  }
  menu.splice(menu.indexOf(produto), 1); // splice(posição, quantos) tira do array
  desenharMenu();
}

// --------------------------------------------------------------------------
// 6. O talão da mesa (AULAS 3, 4 e 5)
// --------------------------------------------------------------------------
const listaTalao = document.querySelector("#lista-talao");
const textoTotal = document.querySelector("#total");
const semPedido = document.querySelector("#sem-pedido");
const aviso = document.querySelector("#aviso");
const botaoLimpar = document.querySelector("#limpar");

const pedido = []; // array de linhas { codigo, nome, preco, quantidade }

// Mostra a mensagem no aviso; com "", esconde-o
function mostrarAviso(mensagem) {
  aviso.textContent = mensagem;
  aviso.hidden = mensagem === "";
}

// Acumulador (AULA 3): += soma a cada volta do ciclo
function calcularTotal() {
  let total = 0; // let, porque o valor muda
  for (const linha of pedido) {
    total += linha.preco * linha.quantidade;
  }
  return total;
}

// Os data-* (AULA 6) guardam informação no próprio botão: dataset.acao, dataset.codigo
function criarBotaoTalao(simbolo, acao, codigo, descricao) {
  const botao = document.createElement("button");
  botao.type = "button";
  botao.className = "botao botao-pequeno";
  botao.textContent = simbolo;
  botao.dataset.acao = acao;
  botao.dataset.codigo = codigo;
  botao.setAttribute("aria-label", descricao); // o que o leitor de ecrã lê (acessibilidade)
  return botao;
}

function desenharTalao() {
  listaTalao.innerHTML = "";
  semPedido.hidden = pedido.length > 0;
  botaoLimpar.disabled = pedido.length === 0; // sem pedido, não há o que limpar

  for (const linha of pedido) {
    const item = document.createElement("li");
    const texto = document.createElement("span");
    texto.className = "linha-texto";
    texto.textContent = `${linha.quantidade} x ${linha.nome}: ${linha.preco * linha.quantidade} escudos`;

    const menos = criarBotaoTalao("-", "menos", linha.codigo, `Menos um ${linha.nome}`);
    const mais = criarBotaoTalao("+", "mais", linha.codigo, `Mais um ${linha.nome}`);

    item.append(texto, menos, mais);
    listaTalao.append(item);
  }
  textoTotal.textContent = calcularTotal();
}

// Valida (AULA 2: if/else) e depois acrescenta ao array (push) ou soma à quantidade
function pedir(codigo, quantidade) {
  const produto = procurarProduto(codigo);
  if (produto === undefined) {
    mostrarAviso(`O código "${codigo}" não existe.`);
    return;
  }
  if (!produto.disponivel) {
    mostrarAviso(`Desculpem, hoje já não há ${produto.nome}.`);
    return;
  }
  mostrarAviso("");
  const linha = pedido.find((item) => item.codigo === codigo);
  if (linha === undefined) {
    pedido.push({ codigo: codigo, nome: produto.nome, preco: produto.preco, quantidade: quantidade });
  } else {
    linha.quantidade += quantidade; // já estava no pedido: soma
  }
  desenharTalao();
}

// Ciclo for clássico (AULA 3) com índice, para saber a posição a tirar
function retirar(codigo) {
  for (let i = 0; i < pedido.length; i++) {
    if (pedido[i].codigo === codigo) {
      pedido.splice(i, 1);
      mostrarAviso("");
      desenharTalao();
      return;
    }
  }
  mostrarAviso(`O pedido não tem o código "${codigo}".`);
}

// Tira uma unidade; se era a última, tira a linha toda
function tirarUm(codigo) {
  const linha = pedido.find((item) => item.codigo === codigo);
  if (linha === undefined) {
    return;
  }
  if (linha.quantidade === 1) {
    retirar(codigo);
    return;
  }
  linha.quantidade -= 1;
  mostrarAviso("");
  desenharTalao();
}

desenharTalao(); // desenha o talão vazio no início

// --------------------------------------------------------------------------
// 7. Eventos: os cliques (AULA 6)
// --------------------------------------------------------------------------
function limparPedido() {
  pedido.splice(0, pedido.length); // tira todas as linhas
  mostrarAviso("");
  desenharTalao();
}
// Passamos a função SEM parênteses: o browser é que a chama quando houver clique
botaoLimpar.addEventListener("click", limparPedido);

// DELEGAÇÃO DE EVENTOS: um só listener na lista trata de todos os botões.
// O clique "sobe" (propagação) dos botões até à lista; evento.target diz qual foi.
listaTalao.addEventListener("click", function (evento) {
  const acao = evento.target.dataset.acao;
  const codigo = evento.target.dataset.codigo;
  if (acao === "mais") {
    pedir(codigo, 1);
  } else if (acao === "menos") {
    tirarUm(codigo);
  }
});

// --------------------------------------------------------------------------
// 8. Eventos: o teclado (AULA 6, ajustado na AULA 7)
// --------------------------------------------------------------------------
// tagName vem em MAIÚSCULAS. Quem escreve num campo não está a usar atalhos.
const CAMPOS_DE_ESCREVER = ["INPUT", "TEXTAREA", "SELECT"];

document.addEventListener("keydown", function (evento) {
  if (CAMPOS_DE_ESCREVER.includes(evento.target.tagName)) {
    return;
  }
  if (evento.repeat) {
    return; // tecla ficou carregada: só conta a 1.ª vez
  }
  if (evento.key === "Escape") {
    mostrarAviso("");
  } else if (procurarProduto(evento.key) !== undefined) {
    pedir(evento.key, 1); // teclas 1 a 5 pedem o produto com esse código
  }
});

// --------------------------------------------------------------------------
// 9. Eventos: a pesquisa (AULA 6) - "input" dispara a cada letra escrita
// --------------------------------------------------------------------------
pesquisa.addEventListener("input", desenharMenu);

/////////////////////////////////////////////

const dados = fetch("../dados/menu.json").then(
  (resposta) => {
    if (resposta.ok) {
      return resposta.json()
    }
  }
)

console.log({dados})

const dados = fetch("./dados/menu.json")
  .then((resposta) => {
    if (!resposta.ok) {
      throw new Error("Erro ao carregar o ficheiro JSON");
    }

    return resposta.json();
  })
  .then((dados) => {
    console.log(dados);
  })
  .catch((erro) => {
    console.error(erro);
  });