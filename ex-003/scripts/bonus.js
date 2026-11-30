// Bónus - Ficha 3: Adivinha o Número
function jogar() {
  const segredo = Math.floor(Math.random() * 100) + 1; // de 1 a 100
  let tentativas = 0;
  let palpite;

  do {
    const resposta = prompt("Adivinha o número (1 a 100):");

    if (resposta === null) {
      console.log(`Desististe! O número secreto era ${segredo}.`);
      return;
    }

    palpite = resposta.trim() === "" ? NaN : Number(resposta);

    if (Number.isNaN(palpite)) {
      console.log("Isso não é um número. Tenta outra vez.");
      continue; // não conta como tentativa; volta à condição
    }

    tentativas++;

    if (palpite < segredo) {
      console.log(`${palpite}: o número secreto é MAIOR.`);
    } else if (palpite > segredo) {
      console.log(`${palpite}: o número secreto é MENOR.`);
    }
  } while (palpite !== segredo);

  console.log(`Acertaste! Era o ${segredo}, em ${tentativas} tentativa(s).`);
}

jogar();
