// ==========================================================================
// Ficha 3 - A Tabuada
// ==========================================================================

// Pergunta até a resposta ser um inteiro de 1 a 10. Cancelar devolve 0.
function pedirNumeroDe1a10() {
  let numero;
  let resposta;

  do {
    resposta = prompt("Que tabuada querem ver? (1 a 10)");

    if (resposta === null) {
      return 0; // Cancelar: sai da função (e do ciclo)
    }

    numero = resposta.trim() === "" ? NaN : Number(resposta);
  } while (!Number.isInteger(numero) || numero < 1 || numero > 10);

  return numero;
}

function mostrarTabuada(numero) {
  for (let i = 1; i <= 10; i++) {
    console.log(`${numero} x ${i} = ${numero * i}`);
  }
}

function somarTabuada(numero) {
  let soma = 0;
  for (let i = 1; i <= 10; i++) {
    soma += numero * i;
  }
  return soma;
}

function mostrarResultadosPares(numero) {
  console.log(`Resultados pares da tabuada do ${numero}:`);
  for (let i = 1; i <= 10; i++) {
    const resultado = numero * i;
    if (resultado % 2 !== 0) {
      continue; // salta os ímpares
    }
    console.log(resultado);
  }
}

// --- Programa principal ---
const numero = pedirNumeroDe1a10();

if (numero !== 0) {
  mostrarTabuada(numero);
  console.log(`A soma da tabuada do ${numero} é ${somarTabuada(numero)}.`);
  mostrarResultadosPares(numero);
}
