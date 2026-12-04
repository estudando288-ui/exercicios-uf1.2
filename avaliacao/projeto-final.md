# Projeto Final (Grupo): Uma Aplicação React com Dados da Internet

**UF1.2 — Programação Frontend e Interatividade Web · Anunciado na aula 14 (10/12) · Entrega e apresentação na aula 17 (15/12) · Em grupo**

Chegou a hora de juntar tudo o que aprenderam na UF1.2 numa aplicação a sério. Em grupo, vão construir uma aplicação React que vai buscar dados a uma API pública, deixa pesquisar, ver os detalhes de cada item, guardar favoritos e enviar uma mensagem por um formulário validado, e que qualquer pessoa consegue usar, incluindo só com o teclado.

O projeto começa na aula 14, quando os grupos são formados. As aulas 15 (acessibilidade) e 16 (routing e estado global) dão exatamente o que falta ao projeto: apliquem logo o que aprenderem. Na aula 17 têm cerca de 4 horas para terminar e depois apresentam.

## Escolher o Tema

Cada grupo escolhe um destes temas. Todas as APIs são gratuitas e não precisam de chave nem de registo:

1. **Receitas do Mundo**, com a [TheMealDB](https://www.themealdb.com/api.php):
   - pesquisa: `https://www.themealdb.com/api/json/v1/1/search.php?s=arroz`
   - detalhe: `https://www.themealdb.com/api/json/v1/1/lookup.php?i=52772`
2. **Biblioteca**, com a [Open Library](https://openlibrary.org/developers/api):
   - pesquisa: `https://openlibrary.org/search.json?q=pepetela&limit=20`
   - detalhe: `https://openlibrary.org/works/OL45804W.json`
   - capas: `https://covers.openlibrary.org/b/id/CODIGO-M.jpg`
3. **Séries de TV**, com a [TVmaze](https://www.tvmaze.com/api):
   - pesquisa: `https://api.tvmaze.com/search/shows?q=amor`
   - detalhe: `https://api.tvmaze.com/shows/82`
4. **Meteo das Ilhas**, com a [Open-Meteo](https://open-meteo.com/en/docs):
   - a lista das ilhas de Cabo Verde (nome, latitude e longitude) fica num ficheiro vosso, em JavaScript;
   - o tempo de cada ilha: `https://api.open-meteo.com/v1/forecast?latitude=14.93&longitude=-23.51&current=temperature_2m,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min&timezone=auto`

Outra API pública, sem chave, só com a aprovação do formador até ao fim da aula 14. Antes de escolherem, abram o link de pesquisa no browser e confirmem que aparecem dados.

## Regras

1. **Grupos de 2 ou 3**, definidos na aula 14. Todos programam: cada pessoa tem de ter commits seus e de saber explicar qualquer parte do código.
2. **Um repositório por grupo** no GitHub, com todos os membros como colaboradores (**Settings → Collaborators**). Cada pessoa faz commits com a sua conta: **pelo menos 4 commits por pessoa**, com mensagens claras.
3. Projeto criado com o **Vite** e o **React** (JavaScript), como na aula 11. Podem usar o **React Router** e, se quiserem, uma biblioteca de componentes (Material UI, Ant Design), mas a acessibilidade é avaliada na mesma.
4. **A inteligência artificial não escreve o vosso código.** Podem consultar o MDN, a documentação do React e os vossos guias. Na apresentação, o formador faz perguntas a cada pessoa sobre o código.
5. Nada de chaves de API, palavras-passe ou dados pessoais no código.

## O Que a Aplicação Tem de Ter

### 1. Páginas e Navegação (React Router)

1. Pelo menos estas seis rotas:
   - `/`: **Início**, com o nome da aplicação, uma frase sobre ela e um link para explorar;
   - `/explorar`: **a lista** que vem da API, com pesquisa;
   - `/item/:id`: **o detalhe** de um item (por exemplo, `/item/52772` ou `/item/82`);
   - `/favoritos`: **os favoritos** guardados;
   - `/contacto`: **o formulário**;
   - `*`: uma página **"Página não encontrada"**, com um link para o início.
2. Um menu de navegação com `NavLink`, presente em todas as páginas, que mostra a página atual.
3. Cada item da lista tem um `Link` para a sua página de detalhe; a página de detalhe lê o `id` com `useParams`.

### 2. Dados da API

1. A lista é pedida à API com `fetch` (ou Axios) dentro de um `useEffect`, com as dependências certas.
2. A página mostra sempre um destes três estados, além dos dados:
   - **a carregar** (por exemplo, "A carregar receitas...");
   - **erro**, com uma mensagem clara (experimentem desligar a internet);
   - **sem resultados** ("Não encontrámos nada para «xyz»").
3. **Pesquisa:** um campo de pesquisa controlado. O texto pesquisado fica no endereço, na *query string* (`/explorar?q=arroz`), com `useSearchParams`: se copiarem o endereço e o abrirem noutro separador, a pesquisa aparece igual.
4. A página de detalhe pede à API os dados desse item (ou procura-os na lista que já têm) e mostra pelo menos quatro informações e uma imagem, quando a API tiver.

### 3. Estado Global: os Favoritos (Context API)

1. Um **Context** (por exemplo, `FavoritosContext`), com o *Provider* à volta da aplicação, que guarda a lista de favoritos e as funções para adicionar e remover.
2. Um botão "Adicionar aos favoritos" / "Remover dos favoritos" nos cartões da lista **e** na página de detalhe, com `aria-pressed`.
3. O **número de favoritos** aparece no menu, em todas as páginas.
4. A página `/favoritos` mostra os favoritos (com o mesmo componente de cartão da lista) e uma frase quando ainda não há nenhum.

### 4. O Formulário de Contacto

1. Pelo menos quatro campos, **controlados** com `useState`: nome, e-mail, assunto (um `select`) e mensagem.
2. Validação enquanto escrevem, com estas regras: nome com 3 ou mais caracteres; e-mail válido; assunto escolhido; mensagem com 10 a 500 caracteres, com contador.
3. Erros acessíveis, como na Avaliação Intermédia: a mensagem por baixo do campo, `aria-invalid` e `aria-describedby`.
4. Ao enviar (sem servidor: `preventDefault`), se tudo estiver certo, mostram uma mensagem de confirmação e limpam o formulário; se não, o foco vai para o primeiro campo errado.

### 5. Componentes

1. Pelo menos **cinco componentes vossos**, com props, numa pasta `src/components/` (por exemplo, `Cabecalho`, `Cartao`, `BotaoFavorito`, `Carregando`, `MensagemErro`, `CampoFormulario`).
2. Pelo menos um componente usado em **dois sítios** (o `Cartao` na lista e nos favoritos, por exemplo).
3. As páginas numa pasta `src/pages/` e o Context numa pasta `src/context/`.
4. Listas com `key` única (o `id` do item, nunca a posição).

### 6. Acessibilidade

1. Em cada página: `header`, `nav`, `main` e `footer`; um só `h1`; títulos por ordem.
2. Todas as imagens com `alt` que descreve (ou `alt=""` se forem só decoração).
3. Todos os campos com `label`; todos os botões com texto (ou `aria-label`).
4. Tudo funciona **só com o teclado** (Tab, Enter, Espaço), com o foco sempre visível. Nada de `div` com `onClick`: usem `button` ou `Link`.
5. **Lighthouse (Accessibility) com 90 ou mais** nas páginas Início, Explorar e Contacto.

### 7. Qualidade, Git e README

1. `npm run build` termina sem erros, e a Console do browser não tem erros nem avisos do React (como "Each child in a list should have a unique key").
2. Código formatado com o Prettier, com nomes claros.
3. O `README.md` tem:
   - o nome da aplicação, o tema e a API usada (com o link);
   - como correr o projeto (`npm install` e `npm run dev`);
   - duas capturas de ecrã (a lista e o detalhe);
   - **quem fez o quê**: o nome de cada pessoa e as partes que programou.

### Se Sobrar Tempo (Valorização)

Não são obrigatórios, mas contam para o critério 5 quando há empate entre níveis:

- guardar os favoritos no `localStorage`, para não se perderem ao recarregar;
- o título do separador (`document.title`) muda em cada página;
- publicar a aplicação na internet (por exemplo, no Netlify ou no Vercel) e pôr o link no README.

## A Apresentação (Aula 17)

1. **8 minutos por grupo:**
   - uma demonstração da aplicação a funcionar, incluindo só com o teclado e com a pesquisa no endereço;
   - cada pessoa mostra e explica uma parte do código que programou.
2. Depois, **perguntas do formador**, a cada pessoa, sobre qualquer parte do código.
3. Levem o projeto já a correr (`npm run dev`) antes de começar, e a internet a funcionar.

## Entrega

Até à hora indicada na aula 17, enviem ao formador o link do repositório. O último commit tem de estar no ramo `main`.

## Critérios de Avaliação (20 valores)

**Parte A: a aplicação (16 valores, igual para todo o grupo)**

1. **Páginas e navegação (2 valores):** as seis rotas, o menu com `NavLink`, links para o detalhe e `useParams`.
2. **Dados da API (3 valores):** `fetch` no `useEffect`; os estados a carregar, erro e sem resultados; pesquisa na *query string*; página de detalhe.
3. **Favoritos com Context (2 valores):** Context com Provider; adicionar e remover na lista e no detalhe; o número no menu; a página de favoritos.
4. **Formulário (2 valores):** campos controlados; as quatro regras enquanto escrevem; erros acessíveis; confirmação e foco no primeiro erro.
5. **Componentes e código (3 valores):** cinco componentes com props; reutilização; pastas organizadas; `key` certas; código limpo e sem repetições.
6. **Acessibilidade (2 valores):** estrutura semântica, `alt`, `label`, teclado e foco visível; Lighthouse com 90 ou mais.
7. **Qualidade, Git e README (2 valores):** `npm run build` sem erros e Console limpa; README completo; commits de todos.

**Parte B: a apresentação (4 valores, de cada pessoa)**

1. Demonstração clara e dentro do tempo (1 valor, igual para o grupo).
2. Explicação da parte do código que programou (2 valores).
3. Respostas às perguntas sobre o código (1 valor).

A nota de cada pessoa é a Parte A do grupo mais a sua Parte B. Quem não tiver commits seus, ou não souber explicar nenhuma parte do código, pode ter uma nota diferente da do grupo.

Bom trabalho! Comecem pela lista a vir da API e pelas rotas; os favoritos e o formulário vêm depois.
