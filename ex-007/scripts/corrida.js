// ==========================================================================
// Ficha 7: As Inscrições na Corrida da Baía
// ==========================================================================

const IDADE_MINIMA = 10;
const IDADE_MAXIMA = 80;
const IDADE_MINIMA_10KM = 16; // o percurso de 10 km é só a partir desta idade
const IDADE_MEIO_PRECO = 18; // abaixo desta idade, paga-se metade

// O preço de cada percurso, em escudos (a chave é o value da <option>)
const PRECOS = {
  "5 km": 300,
  "10 km": 500,
};

const inscritos = []; // as inscrições feitas, pela ordem
let proximoDorsal = 101; // o número do dorsal da próxima inscrição

// Escrevam o vosso código por baixo desta linha
