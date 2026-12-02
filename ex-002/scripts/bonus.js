// ==========================================================================
// Desafio Bónus: Ano Bissexto
// ==========================================================================

const ano = Number(prompt("Digita o ano para verificar: "));

if (Number.isNaN(ano)) {
  console.log(" Digite ano válido.");
} else {
  const bissexto = (ano % 4 === 0 && ano % 100 !== 0) || ano % 400 === 0;
  const dias = bissexto ? 366 : 365; 

  console.log(`${ano} é bissexto: ${bissexto}`);
  console.log(`${ano} tem ${dias} dias.`);
}