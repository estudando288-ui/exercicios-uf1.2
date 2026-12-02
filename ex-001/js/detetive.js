// ==========================================================================
// O Detetive de Erros: a Mercearia da Tia Lena
// Este ficheiro tem 6 erros. Corrijam um de cada vez e, ao lado de cada
// correção, escrevam um comentário com a mensagem que a Console mostrava.
// ==========================================================================

const nomeLoja = "Mercearia da Tia Lena";
//let nome produto = "Arroz";
let nomeProduto = "Arroz";
let precoQuilo = 150;
//let 2quilos = precoQuilo * 2;
let quilos = precoQuilo * 2;

//console.log(`${nomeLoja}: ${nomeProduto} a ${PrecoQuilo} escudos o quilo.`);
console.log(`${nomeLoja}: ${nomeProduto} a ${precoQuilo} escudos o quilo.`);

//const stock = 40; mudar para let
let stock = 40;
stock = stock - 5;
console.log(`Ficaram ${stock} sacos de arroz.`);

let quantidade = "3";
//let total = precoQuilo + quantidade; mudar soma para multiplicação
let total = precoQuilo * quantidade;
console.log(`3 quilos custam ${total} escudos.`);

//let emPromocao = "false";
let emPromocao = false;
console.log(typeof emPromocao);
