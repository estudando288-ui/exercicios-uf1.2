// ==========================================================================
// Ficha 3 - O Mealheiro para o Carnaval
// ==========================================================================

// Pergunta até a resposta ser um número maior do que 0. Cancelar devolve 0.
function pedirNumeroPositivo(pergunta) {
  let numero;
  let resposta;

  do {
    resposta = prompt(pergunta);

    if (resposta === null) {
      return 0; // sem isto, Cancelar daria um ciclo infinito
    }

    numero = resposta.trim() === "" ? NaN : Number(resposta);
  } while (Number.isNaN(numero) || numero <= 0);

  return numero;
}

// Quantos dias até chegar ao objetivo (a avó junta 500 de 7 em 7 dias)
function diasParaPoupar(objetivo, porDia) {
  let total = 0;
  let dias = 0;

  while (total < objetivo) {
    dias++;
    total += porDia;

    if (dias % 7 === 0) {
      total += 500; // a avó
      console.log(`Semana ${dias / 7}: ${total} escudos`);
    }
  }

  return dias;
}

function semanasEDias(dias) {
  const semanas = Math.floor(dias / 7);
  const sobram = dias % 7;
  return `${semanas} semana(s) e ${sobram} dia(s)`;
}

// --- Programa principal ---
const objetivo = pedirNumeroPositivo("Quanto custa a viagem (escudos)?");

if (objetivo !== 0) {
  const porDia = pedirNumeroPositivo("Quanto conseguem poupar por dia (escudos)?");

  if (porDia !== 0) {
    const dias = diasParaPoupar(objetivo, porDia);
    console.log(`Precisam de ${dias} dias: ${semanasEDias(dias)}.`);
  }
}
