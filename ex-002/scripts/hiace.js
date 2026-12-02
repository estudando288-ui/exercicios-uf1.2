// ==========================================================================
// Ficha 2 - A Hiace para o Interior
// ==========================================================================

// Destino
// variaveis e menu de opcção
const opcaoDestino = Number(
  prompt("Qual o ser destino: \n1 Assomada, \n2 Tarrafal, \n3 Pedra Badejo, \n4 Cidade Velha"),
);

let destino;
let preco;

switch (opcaoDestino) {
  case 1:
    destino = "Assomada";
    preco = 250;
    break;
  case 2:
    destino = "Tarrafal";
    preco = 500;
    break;
  case 3:
    destino = "Pedra Badejo";
    preco = 200;
    break;
  case 4:
    destino = "Cidade Velha";
    preco = 100;
    break;
  default:
    destino = null;
    console.log("Esse destino não existe.");
}

// se opºçao for valido peder idade, hora e se tem bagagem
if (destino !== null) {
  const idade = Number(prompt("Idade do passageiro:"));
  const hora = Number(prompt("Hora da viagem (0 a 23):"));
  const resposta = prompt("Tem bagagem grande? (s/n)");
  const bagagem = resposta === "s";

  if (Number.isNaN(idade) || idade < 0) {
    console.log("A idade não é válida.");
  } else if (Number.isNaN(hora) || !Number.isInteger(hora) || hora < 0 || hora > 23) {
    console.log("A hora tem de ser um número inteiro de 0 a 23.");
  } else if (resposta !== "s" && resposta !== "n") {
    console.log("A resposta sobre a bagagem tem de ser s ou n.");
  } else {
    // Calcular bilhete
    let total = preco;
    let tarifa = "normal";

    if (idade < 5) {
      total = 0;
      tarifa = "Grátis";
    } else if (idade < 12 || idade >= 65) {
      total = preco / 2;
      tarifa = "Metade do preço";
    }

    if (bagagem) {
      total = total + 100;
    }

    const noturna = hora >= 19 || hora < 6;
    if (noturna) {
      total = total + 50;
    }

    // saida
    console.log(`Destino: ${destino}`);
    console.log(`Hora: ${hora}h`);
    console.log(`Tarifa: ${tarifa}`);
    console.log(`Bagagem grande: ${bagagem}`);
    console.log(`Viagem noturna: ${noturna}`);
    console.log(`Total: ${total} escudos`);
  }
}
