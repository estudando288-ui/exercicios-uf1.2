// ==========================================================================
// Ficha 1 - A Viagem entre Ilhas
// ==========================================================================

// --- Variáveis da viagem
const origem = "Praia (Santiago)";
const destino = "São Filipe (Fogo)";
const precoBilhete = 3500;
let passageiros = 2;
let lugaresLivres = 120
const temCamarote = false;
let numeroLugar;
const observacoes = null;

// --- typeof de cada variável ---
console.log(typeof origem);
console.log(typeof destino);
console.log(typeof precoBilhete);
console.log(typeof passageiros);
console.log(typeof lugaresLivres);
console.log(typeof temCamarote); 
console.log(typeof numeroLugar);
console.log(observacoes);

// --- Cálculos ---
let total = precoBilhete * passageiros;
lugaresLivres -= passageiros;
numeroLugar = 27;

// --- O bilhete ---
console.log(`Viagem: ${origem} -> ${destino}`);
console.log(`Passageiros: ${passageiros}`);
console.log(`Lugar: ${numeroLugar}`);
console.log(`Camarote: ${temCamarote}`);
console.log(`Total: ${total} escudos`);
console.log(`Lugares livres no barco: ${lugaresLivres}`);

// --- mais um passageiro ---
passageiros += 1;
total = precoBilhete * passageiros;
lugaresLivres = lugaresLivres - 1;

console.log(`Com ${passageiros} passageiros, o total é ${total} escudos.`);
console.log(`Lugares livres no barco: ${lugaresLivres}`);
