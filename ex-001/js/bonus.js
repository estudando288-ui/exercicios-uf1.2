// Bónus - Ficha 1: nome e idade com prompt
const anoAtual = 2026;

const nome = prompt("Digita o teu nome. ");
const respostaAno = prompt("Em que ano nasceste?");
const anoNascimento = Number(respostaAno);

console.log(typeof respostaAno);
console.log(typeof anoNascimento);

const idade = anoAtual - anoNascimento;
console.log(`Olá, ${nome}! Este ano fazes ${idade} anos.`);

// Com "dois mil": Number("dois mil") dá NaN (não é um número), e
// 2026 - NaN também dá NaN. Por isso aparece "fazes NaN anos".
// Não há erro: o JavaScript só dá um resultado sem sentido.
