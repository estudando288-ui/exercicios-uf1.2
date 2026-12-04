// ==========================================================================
// A Biblioteca da Escola
// ==========================================================================

// Os livros da biblioteca (não mudem estes dados)
const livros = [
  {
    titulo: "O Mar de Santo Antão",
    autor: "Lúcia Fortes",
    ano: 1998,
    paginas: 212,
    disponivel: true,
  },
  {
    titulo: "Contos da Ribeira Grande",
    autor: "Lúcia Fortes",
    ano: 2005,
    paginas: 148,
    disponivel: false,
  },
  {
    titulo: "A Morna do Pescador",
    autor: "Manuel Semedo",
    ano: 1987,
    paginas: 96,
    disponivel: true,
  },
  {
    titulo: "Chuva no Fogo",
    autor: "Inês Varela",
    ano: 2012,
    paginas: 310,
    disponivel: true,
  },
  {
    titulo: "O Último Barco para o Maio",
    autor: "Manuel Semedo",
    ano: 1979,
    paginas: 254,
    disponivel: false,
  },
  {
    titulo: "Histórias da Praia",
    autor: "Inês Varela",
    ano: 2020,
    paginas: 180,
    disponivel: true,
  },
];

// Escrevam o vosso código por baixo desta linha

//Mostra Livro
function mostrarLivros() {
  for (const livro of livros) {
    const { disponivel } = livro
    const status = disponivel ? "disponivel" : "emprestado";

    console.log(`${livro.titulo} de ${livro.autor} (${livro.ano}): ${status}`)
  }
}

//Konta kez Disponível
function contarDisponiveis() {
  let total = 0;

  for (const livro of livros) {
    const { disponivel } = livro

    if (disponivel) {
      total++;
    }
  }
  return total
}

//Konta pagina
function totalPaginas() {
  let total = 0;

  for (const livro of livros) {
    const { paginas } = livro

    total += paginas;
  }
  return total;
}

//Procura pa titulo
function procurarLivro(titulo) {
  return livros.find((livro) => livro.titulo === titulo);
}

//Pista livro pa titulo
function emprestar(titulo) {
  const livro = procurarLivro(titulo);

  if (livro === undefined) {

    console.log(`O livro "${titulo}" não existe.`)

  } else if (livro.disponivel === false) {

    console.log(`"${titulo}" já está emprestado.`)

  } else {
    livro.disponivel = false;
    console.log(`Emprestaram "${titulo}".`);
  }
}

//Intrega livro pa titulo
function devolver(titulo) {
  const livro = procurarLivro(titulo);

  if (livro === undefined) {

    console.log(`O livro "${titulo}" não existe.`)

  } else if (livro.disponivel) {

    console.log(`"${titulo}" já está na biblioteca.`)

  } else {
    livro.disponivel = true;
    console.log(`Devolveram "${titulo}".`);
  }
}

//Procura pa Autor
function livrosDe(autor) {
  return livros.filter((livro) => livro.autor === autor);
}

//Livrus antis 2000
const antigo = livros.filter((livro) => livro.ano < 2000);


//testar saida
mostrarLivros();
console.log(`Disponíveis: ${contarDisponiveis()} de ${livros.length}`);
console.log(`Total de páginas: ${totalPaginas()}`);
emprestar("Chuva no Fogo");
emprestar("Chuva no Fogo");
emprestar("O Diário de Pedra");
devolver("Contos da Ribeira Grande");
devolver("A Morna do Pescador");
console.log(`Disponíveis: ${contarDisponiveis()} de ${livros.length}`);
