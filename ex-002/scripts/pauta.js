// ==========================================================================
// Ficha 2 - A Pauta da Turma
// ==========================================================================

const nome = prompt("Digite o naome do formando:");
const notaFinal = prompt("Nota final (0 a 20):");

const nota =
  notaFinal === null || notaFinal.trim() === ""
    ? NaN
    : Number(notaFinal);

if (Number.isNaN(nota) || nota < 0 || nota > 20) {
  console.log("A nota tem de ser um número de 0 a 20.");
} else {
  let classificacao;

  if (nota < 10) {
    classificacao = "Não aprovado";
  } else if (nota < 14) {
    classificacao = "Suficiente";
  } else if (nota < 16) {
    classificacao = "Bom";
  } else if (nota < 18) {
    classificacao = "Muito bom";
  } else {
    classificacao = "Excelente";
  }

  const aprovado = nota >= 10;
  const faltam = 20 - nota;
  const ePar = nota % 2 === 0;

  console.log(`Formando: ${nome}`);
  console.log(`Nota: ${nota}`);
  console.log(`Classificação: ${classificacao}`);
  console.log(`Aprovado: ${aprovado}`);
  console.log(`Faltam ${faltam} valores para os 20.`);
  console.log(`A nota é um número par: ${ePar}`);
}
