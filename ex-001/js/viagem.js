// Declaração das variáveis
const origem = "Praia (Santiago)";
let destino = "São Filipe (Fogo)";
const precoBilhete = 3500;
let passageiros = 2;
let lugaresLivres = 120;
let temCamarote = false;
let numeroLugar;
let observacoes = null;

// Saida de dados
console.log(typeof origem);
console.log(typeof destino);
console.log(typeof precoBilhete);
console.log(typeof passageiros);
console.log(typeof lugaresLivres);
console.log(typeof temCamarote);
console.log(typeof numeroLugar);
console.log(observacoes);

//Calculo do total
let total = precoBilhete * passageiros;

lugaresLivres -= passageiros;

numeroLugar = 27;

function saida() {
  console.log(`Viagem: ${origem} -> ${destino}`);
  console.log(`Passageiros: ${passageiros}`);
  console.log(`Lugares: ${numeroLugar}`);
  console.log(`Camarote: ${temCamarote}`);
  console.log(`Total: ${total}`);
  console.log(`Lugares livres no barco: ${lugaresLivres}`);
  console.log(`\n`);
}
saida();

//Juntou mais 1 passageiro recalcular o total e o lugar livre
passageiros += 1;

total = precoBilhete * passageiros;
lugaresLivres -= 1;

saida();
