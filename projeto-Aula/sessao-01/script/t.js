const nome = "Ana";
const idade = 28;
const pessoa = { nome: "Ana", idade: 28, cidade: "Praia" };
console.log("Olá, mundo!");
console.log("Nome:", nome, "| Idade:", idade);
console.log("Pessoa completa:", pessoa);
console.log("Nome: %s | Idade: %d", nome, idade);
console.log(
    "%cTexto com estilo/Testando Fun", 
    "color: #00d4ff; font-size: 30px; font-weight: bold; border: 2px solid #ff0000"
);
console.warn("Divisão por zero detectada. Retornando null.");
console.error("Falha ao fazer parse do JSON:");
console.dir(pessoa);
