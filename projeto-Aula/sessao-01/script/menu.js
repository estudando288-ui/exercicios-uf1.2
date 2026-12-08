// ==========================================================================
// UF 1.2 - Café Morabeza (aulas 1 a 5)
// O menu e o talão da mesa na página, com pedidos por prompt e desconto
// ==========================================================================

// --------------------------------------------------------------------------
// 1. Dados e configuração
// --------------------------------------------------------------------------

const NOME_CAFE = "Café Morabeza";
const NUMERO_MESA = 7;
const DESCONTO_CARTAO = 5; // em percentagem
const HORA_ABRIR = 7;
const HORA_FECHAR = 20;

const menu = [
  { codigo: 1, nome: "Café Expresso", preco: 50, disponivel: true },
  { codigo: 2, nome: "Chá", preco: 80, disponivel: true },
  { codigo: 3, nome: "Cappuccino", preco: 120, disponivel: false },
  { codigo: 4, nome: "Latte", preco: 150, disponivel: true },
];

const pedido = []; // linhas do talão: { codigo, nome, preco, quantidade }

// --------------------------------------------------------------------------
// 2. Elementos da página (selecionados uma só vez)
// --------------------------------------------------------------------------

const titulo = document.querySelector("#titulo");
const estado = document.querySelector("#estado");
const selo = document.querySelector("#selo");
const aviso = document.querySelector("#aviso");
const listaMenu = document.querySelector("#lista-menu");
const numeroMesa = document.querySelector("#numero-mesa");
const semPedido = document.querySelector("#sem-pedido");
const listaTalao = document.querySelector("#lista-talao");
const textoTotal = document.querySelector("#total");

// --------------------------------------------------------------------------
// 3. Funções dos dados (não mexem na página)
// --------------------------------------------------------------------------

// Devolve o produto do menu com este código, ou undefined se não houver
function procurarProduto(codigo) {
  return menu.find((produto) => produto.codigo === Number(codigo));
}

// Acrescenta ao pedido; se o produto já existe, soma a quantidade
function acrescentarAoPedido(pedido, produto, quantidade) {
  const linha = pedido.find((item) => item.codigo === produto.codigo);
  if (linha === undefined) {
    pedido.push({
      codigo: produto.codigo,
      nome: produto.nome,
      preco: produto.preco,
      quantidade: quantidade,
    });
  } else {
    linha.quantidade += quantidade; // o produto já estava no pedido
  }
}

// Calcula o subtotal do pedido
function calcularTotal(pedido) {
  let total = 0;
  for (const linha of pedido) {
    total += linha.preco * linha.quantidade;
  }
  return total;
}

// Um cartão de cliente válido tem exatamente 6 algarismos
function cartaoValido(texto) {
  const numero = texto.trim();
  if (numero.length !== 6) {
    return false;
  }
  for (const caracter of numero) {
    if (caracter < "0" || caracter > "9") {
      return false;
    }
  }
  return true;
}

// --------------------------------------------------------------------------
// 4. Funções que desenham a página
// --------------------------------------------------------------------------

// Mostra a mensagem no aviso; com "", esconde o aviso
function mostrarAviso(mensagem) {
  aviso.textContent = mensagem;
  aviso.hidden = mensagem === "";
}

// Diz se o café está aberto, com a frase, a classe e o selo certos
function mostrarEstado() {
  const hora = new Date().getHours(); // a hora do computador, de 0 a 23
  const aberto = hora >= HORA_ABRIR && hora < HORA_FECHAR;

  if (aberto) {
    estado.textContent = `Estamos abertos: são ${hora}h e fechamos às ${HORA_FECHAR}h.`;
    estado.classList.add("aberto");
    selo.src = "imagens/aberto.svg";
    selo.alt = "Aberto";
  } else {
    estado.textContent = `Estamos fechados: são ${hora}h e abrimos às ${HORA_ABRIR}h.`;
    estado.classList.add("fechado");
    selo.src = "imagens/fechado.svg";
    selo.alt = "Fechado";
  }
  selo.hidden = false;
}

// Cria o <li> de um produto (ainda fora da página) e devolve-o
function criarItemMenu(produto) {
  const item = document.createElement("li");
  item.className = "produto";

  const nome = document.createElement("span");
  nome.textContent = `${produto.codigo}. ${produto.nome}`;

  const preco = document.createElement("span");
  preco.className = "preco";
  preco.textContent = `${produto.preco} escudos`;

  item.append(nome, preco);

  if (!produto.disponivel) {
    item.classList.add("esgotado");
    const etiqueta = document.createElement("span");
    etiqueta.className = "etiqueta";
    etiqueta.textContent = "Esgotado";
    item.append(etiqueta);
  }

  return item;
}

function desenharMenu() {
  listaMenu.innerHTML = ""; // apaga os itens que lá estavam
  for (const produto of menu) {
    listaMenu.append(criarItemMenu(produto));
  }
}

function desenharTalao() {
  listaTalao.innerHTML = "";
  semPedido.hidden = pedido.length > 0;

  for (const linha of pedido) {
    const item = document.createElement("li");

    const texto = document.createElement("span");
    texto.textContent = `${linha.quantidade} x ${linha.nome}: ${linha.preco * linha.quantidade} escudos`;

    item.append(
      texto,
      criarBotaoTalao("+", "mais", linha.codigo, `Mais um ${linha.nome}`),
      criarBotaoTalao("×", "retirar", linha.codigo, `Retirar ${linha.nome}`),
    );
    listaTalao.append(item);
  }

  textoTotal.textContent = calcularTotal(pedido);
}

// --------------------------------------------------------------------------
// 5. Ações sobre o pedido (mudam os dados e desenham a página outra vez)
// --------------------------------------------------------------------------

// Devolve o produto se puder ser pedido; senão, mostra o aviso e devolve undefined
function produtoPedivel(codigo) {
  const produto = procurarProduto(codigo);
  if (produto === undefined) {
    mostrarAviso(`O código "${codigo}" não existe.`);
    return undefined;
  }
  if (!produto.disponivel) {
    mostrarAviso(`Desculpem, hoje já não há ${produto.nome}.`);
    return undefined;
  }
  return produto;
}

function pedir(codigo, quantidade) {
  const produto = produtoPedivel(codigo);
  if (produto === undefined) {
    return;
  }
  mostrarAviso("");
  acrescentarAoPedido(pedido, produto, quantidade);
  desenharTalao();
}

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

// --------------------------------------------------------------------------
// 6. Pedido por prompt e talão na Console
// --------------------------------------------------------------------------

// Gera o texto do menu (map transforma cada produto numa linha de texto)
function textoDoMenu() {
  const opcoes = menu.map((produto) => {
    const nota = produto.disponivel ? "" : " (esgotado)";
    return `${produto.codigo} - ${produto.nome} - ${produto.preco} escudos${nota}`;
  });
  return `Escolha um produto pelo seu código:\n${opcoes.join("\n")}\n0 - Terminar o pedido`;
}

// Pergunta até a quantidade ser válida; devolve 0 se o utilizador cancelar
function pedirQuantidade(nomeProduto) {
  let quantidade = 0;

  do {
    const resposta = prompt(`Inserir a quantidade de ${nomeProduto}:`);
    if (resposta === null || resposta.trim() === "0") {
      return 0;
    }
    quantidade = Number(resposta);
  } while (!Number.isInteger(quantidade) || quantidade < 1);

  return quantidade;
}

// Mostra o talão na Console
function mostrarTalao(pedido, desconto) {
  console.log(`===== ${NOME_CAFE} =====`);

  for (const linha of pedido) {
    console.log(
      `${linha.quantidade} x ${linha.nome}: ${linha.preco * linha.quantidade} escudos`,
    );
  }

  const subtotal = calcularTotal(pedido);
  console.log(`Subtotal: ${subtotal} escudos`);

  let aPagar = subtotal;
  if (desconto > 0) {
    const valorDesconto = (subtotal * desconto) / 100;
    aPagar = subtotal - valorDesconto;
    console.log(`Desconto do cartão (${desconto}%): -${valorDesconto} escudos`);
  }

  console.log(`Total a pagar: ${aPagar} escudos`);
}

// Pede o cartão, calcula o desconto e mostra o talão
function fecharPedido() {
  if (pedido.length === 0) {
    console.log("O pedido está vazio: não há nada a pagar.");
    return;
  }

  const cartao = prompt(
    "Número do cartão de cliente (ou Cancelar, se não tiver)",
  );
  let desconto = 0;

  if (cartao !== null && cartaoValido(cartao)) {
    desconto = DESCONTO_CARTAO;
  } else if (cartao !== null) {
    console.log("O cartão não é válido: sem desconto.");
  }

  console.table(pedido);
  mostrarTalao(pedido, desconto);
}

// Regista o pedido da mesa produto a produto, até escrever 0 (ou Cancelar)
function atenderMesa() {
  let codigo = prompt(textoDoMenu());

  while (codigo !== "0" && codigo !== null) {
    const produto = produtoPedivel(codigo.trim());

    if (produto !== undefined) {
      const quantidade = pedirQuantidade(produto.nome);
      if (quantidade > 0) {
        pedir(produto.codigo, quantidade);
      }
    }
    codigo = prompt(textoDoMenu());
  }

  fecharPedido();
}

function criarBotaoTalao(simbolo, acao, codigo, descricao) {
  const botao = document.createElement("button");
  botao.type = "button";
  botao.textContent = simbolo;
  botao.className = "botao botao-pequeno";
  botao.setAttribute("aria-label", descricao);
  botao.addEventListener("click", () => {
    if (acao === "mais") {
      pedir(codigo, 1);
    } else {
      retirar(codigo);
    }
  });
  return botao;
}

// ---------------------- Programa principal ----------------------

titulo.textContent = NOME_CAFE;
numeroMesa.textContent = NUMERO_MESA;

mostrarEstado();
desenharMenu();
desenharTalao();
atenderMesa();
