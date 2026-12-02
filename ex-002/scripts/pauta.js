// ==========================================================================
// A Pauta da Turma
// ==========================================================================

//Declaração das variáveis

const nomeFormmando = prompt("Insira o nome do formando!");
const notaEntrada = (prompt("Insira a nota final(de 0 a 20!"));

let classificacao;

const notaFinal = notaEntrada === null || notaEntrada.trim() === "" ? NaN : Number(notaEntrada);

if (Number.isNaN(notaFinal) || notaFinal < 0 || notaFinal > 20)  {
        console.log("A nota tem de ser um número de 0 a 20.");
} else {
    
    if (notaFinal < 10) {
        classificacao = "Não Aprovado!";
    } else if (notaFinal < 14) {
        classificacao = "Suficiente!";
    } else if (notaFinal < 16) {
        classificacao = "Bom!";
    } else if (notaFinal < 18) {
        classificacao = "Muito Bom!"
    } else {
        classificacao = "Excelente!"
    }
    const valorFaltante = 20 - notaFinal;
    const aprovado = notaFinal >= 10;
    const notaPar = notaFinal % 2 === 0;
    
    console.log(`Formando: ${nomeFormmando}`);
    console.log(`Nota Final: ${notaFinal}`);
    console.log(`Aprovado: ${aprovado}`);
    console.log(`Falta: ${valorFaltante} para 20`);
    console.log(`A Nota é par: ${notaPar}`);
    console.log(typeof notaFinal);
}
