// ==========================================================================
// Desafio Bónus: A Eleição do Delegado de Turma
// ==========================================================================

// Um voto por formando (não mudem estes dados)
const votos = [
  "Keila",
  "Edson",
  "Keila",
  "Djon",
  "Edson",
  "Keila",
  "Mariana",
  "Djon",
  "Keila",
  "Edson",
];

// Escrevam o vosso código por baixo desta linha

//Conta voto 1 por nomi
function contarVotos(lista) {
  const contar = {};

  for (const nome of lista) {
    if (contar[nome] === undefined) {
      contar[nome] = 0;
    }
    contar[nome]++
  }
  return contar;
}

const votoContado = contarVotos(votos);
let totalDeVoto = votos.length;
let maiorVoto = 0;
let vencedor = "";

for (const nome in votoContado) {
  const quantidade = votoContado[nome];
  
  const percentual = (quantidade / totalDeVoto) * 100;

  console.log(`${nome}: ${quantidade} voto(s), ${percentual}%`)

  if (quantidade > maiorVoto) {
    maiorVoto = quantidade;
    vencedor = nome;
  }
}
console.log(`O delegado de turma é ${vencedor}, com ${maiorVoto} voto(s).`);
