/* =====================================================
   ESTUDOS DE JAVASCRIPT
   Temas:
     1. Variáveis (let e const)
     2. Tipos de dados (typeof)
     3. Operadores (aritméticos, lógicos, comparação)
     4. Estruturas de decisão (if / else if / else / switch)
     5. Ciclos (for, while, do-while)
     6. Funções
   ===================================================== */


/* =====================================================
   1. VARIÁVEIS
   let   -> pode ser reatribuída
   const -> não pode ser reatribuída
   ===================================================== */
console.log("===== 1. VARIÁVEIS =====");

let nome = "Ana";      // pode mudar
const age = 20;             // constante
const liveIn = "Praia";     // constante (cidade onde vive)
let isStudent = true;       // é estudante?
let height = 1.75;          // altura em metros
let nota;                   // declarada sem valor (undefined)

console.log("Name:", nome);
console.log("Age:", age);
console.log("City:", liveIn);
console.log("Is Student:", isStudent);
console.log("Height:", height);

// Concatenação de strings
console.log("My name is " + nome + " and I am " + age + " years old and I live in " + liveIn + ".");


/* =====================================================
   2. TIPOS DE DADOS (typeof)
   ===================================================== */
console.log("\n===== 2. TIPOS DE DADOS =====");

console.log(typeof nome);       // string
console.log(typeof age);        // number
console.log(typeof liveIn);     // string
console.log(typeof isStudent);  // boolean
console.log(typeof height);     // number
console.log(typeof nota);       // undefined

// Exemplo prático: calcular o total de cafés
// Nota: prompt() só funciona no navegador. No Node.js, usamos um valor fixo.
const preco = 25;
const nomCafe = "Café";
let quant = typeof prompt === "function"
    ? prompt("Enter the quantity of coffee you want to buy:")
    : "10";
// converte texto em número inteiro se nao tiver valor toma 10 como padrão
let quantidade = parseInt(quant); 
let total = preco * quantidade;

console.log("The total price for " + quantidade + " units of " + nomCafe + " is: " + total);


/* =====================================================
   3. OPERADORES
   ===================================================== */
console.log("\n===== 3. OPERADORES =====");

// --- Aritméticos ---
console.log(10 + 3 * 2);        // 16 (multiplicação primeiro)
console.log((10 + 3) * 2);      // 26 (parênteses primeiro)
console.log(17 % 3);            // 2  (resto da divisão)
console.log(20 % 2);            // 0  (número par)
console.log(2 ** 4);            // 16 (potência)

// --- Coerção de tipos ---
console.log("7" + 3);           // "73" (concatenação)
console.log("7" * 3);           // 21   (converte para número)
console.log(parseInt("12 anos")); // 12
console.log(Number("12 anos"));   // NaN

// --- Comparação ---
console.log("5" == 5);          // true  (compara só o valor)
console.log("5" === 5);         // false (compara valor e tipo)

// --- Lógicos: && (e), || (ou), ! (não) ---
console.log(5 > 3 && 2 > 4);    // false
console.log(5 > 3 || 2 > 4);    // true
console.log(!(5 > 3));          // false

// Exemplo com variáveis
const idadeBase = 18;
const genero = "m";
console.log(idadeBase >= 18 && genero === "m"); // true


/* =====================================================
   4. ESTRUTURAS DE DECISÃO
   if, else if, else, switch
   ===================================================== */
console.log("\n===== 4. ESTRUTURAS DE DECISÃO =====");

// --- if simples com operador lógico ---
if (idadeBase >= 18 && genero === "m") {
    console.log("You are an adult male.");
}

// --- if / else if / else ---
// Se idade >= 18, faz isso; senão, se idade >= 13, faz aquilo; senão, faz outra coisa.
let idade = 17;

if (idade >= 18) {
    console.log("You are an adult.");
} else if (idade >= 13) {
    console.log("You are a teenager.");
} else {
    console.log("You are a child.");
}

// --- switch ---
let nacionalidade = "cv";

switch (nacionalidade) {
    case "cv":
        console.log("You are from Cape Verde.");
        break;
    case "sen":
        console.log("You are from Senegal.");
        break;
    case "gnb":
        console.log("You are from Guinea-Bissau.");
        break;
    case "moc":
        console.log("You are from Mozambique.");
        break;
    case "ang":
        console.log("You are from Angola.");
        break;
    case "bf":
        console.log("You are from Burkina Faso.");
        break;
    default:
        console.log("You are from another country.");
}


/* =====================================================
   5. CICLOS (LOOPS)
   for, while, do-while
   ===================================================== */
console.log("\n===== 5. CICLOS =====");

// --- for: de 0 a 5 ---
for (let i = 0; i <= 5; ++i) {
    console.log("Iteration:", i);
}

// --- for: calculando o preço do café ---
const precoCafe = 120;
for (let qtd = 1; qtd <= 5; qtd++) {
    console.log(`${qtd} café(s): ${qtd * precoCafe} escudos`);
}

// --- for: contagem decrescente de 3 a 1 ---
for (let segundos = 3; segundos >= 1; segundos--) {
    console.log(segundos);
}
console.log("O café está aberto!");

// --- for: contador de 10 a 0 ---
for (let i = 10; i >= 0; i--) {
    console.log(i);
}

// --- while: testa a condição ANTES de executar ---
idade = 15; // reatribuição (sem let, porque já foi declarada)
while (idade < 18) {
    console.log("You are not an adult yet.");
    idade++;
}

// --- do-while: executa PELO MENOS UMA VEZ, testa a condição depois ---
do {
    console.log("This will run at least once.");
    idade++;
} while (idade < 18);


/* =====================================================
   6. FUNCTIONS
   ===================================================== 

   function nameFunction(parameter) {
    // corpo da função
    return parameter; // retorna o valor do parâmetro
    }*/
console.log("\n===== 6. FUNÇÕES =====");

function greet(name) {
    console.log("Hello, " + name + "!");
}

greet("Alice");
greet("Bob");

/* =====================================================
   7. ARROW FUNCTIONS
   =====================================================

   const arrowFunction = (parameter) => {
    // corpo da função
    return parameter; // retorna o valor do parâmetro
   };*/
console.log("\n===== 7. ARROW FUNCTIONS =====");
   const square = (number) => {
    return number * number;
   }

   console.log("Square of 5:", square(5));

/* =====================================================
   8. ARRAYS
   ===================================================== */
console.log("\n===== 8. ARRAYS =====");

let produtos = ["Cafe", "Cappuccino", "Mocha", "Ice Tea", "Sopa"];

console.log("Produtos:", produtos);

// Acessar elementos
console.log("First product:", produtos[0]);
console.log("Last product:", produtos[produtos.length - 1]);

// Alterar elemento
produtos[4] = "Sandwich";
console.log("Updated products:", produtos);

// Adicionar no final
produtos.push("Chocolate");
console.log("Updated products:", produtos);

// Remover o último elemento
produtos.pop();
console.log("Updated products:", produtos);

// Remover o primeiro elemento
produtos.shift();
console.log("Updated products:", produtos);

// Adicionar no início
produtos.unshift("Espresso");
console.log("Updated products:", produtos);

// Remover elementos com splice()
produtos.splice(2, 1);
console.log("Updated products:", produtos);

// Adicionar elementos com splice()
produtos.splice(1, 0, "Latte");
console.log("Updated products:", produtos);

const alunos = [
    { nome: "Ana", morada: "Praia" },
    { nome: "Bruno", morada: "Cidade" },
    { nome: "Carla", morada: "Aldeia" },
    { nome: "David", morada: "Vila" }
];

console.log("Alunos:", alunos);

// percorre o array de objetos e imprime os nomes e moradas usando for
console.log("===== Percorrendo o array de objetos com for =====");
for (let i = 0; i < alunos.length; i++) {
    console.log(alunos[i]);
}

// percorre o array de objetos e imprime os nomes e moradas
console.log("===== Percorrendo o array de objetos =====");
alunos.forEach((aluno) => {
    console.log("Nome:", aluno.nome, "| Morada:", aluno.morada);
}); 

// Aula 05 - Manipulação do DOM: o JavaScript Mexe na Página
const estado = document.querySelector("#estado");
const selo = document.querySelector("#selo");

const hora = new Date().getHours();
const aberto = hora >= 7 && hora < 20;

if (aberto) {
  estado.textContent = `Estamos abertos: são ${hora}h e fechamos às 20h.`;
  estado.classList.add("aberto");
  selo.src = "imagens/aberto.svg";
  selo.alt = "Aberto";
} else {
  estado.textContent = `Estamos fechados: são ${hora}h e abrimos às 7h.`;
  estado.classList.add("fechado");
  selo.src = "imagens/fechado.svg";
  selo.alt = "Fechado";
}
selo.hidden = false;

const menu = document.querySelector("#lista-menu");

const itensMenu = document.createElement("li");
itensMenu.textContent = "Café Expresso";
menu.appendChild(itensMenu);

const itensMenu2 = document.createElement("li");
itensMenu2.textContent = "Cappuccino";
menu.appendChild(itensMenu2);

const itensMenu3 = document.createElement("li");
itensMenu3.textContent = "Mocha";
menu.appendChild(itensMenu3);

const itensMenu4 = document.createElement("li");
itensMenu4.textContent = "Bu-atxa";
menu.appendChild(itensMenu4);
