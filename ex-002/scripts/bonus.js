// Bónus - Ficha 2: ano bissexto
const ano = Number(prompt("Que ano quer verificar?"));

if (Number.isNaN(ano)) {
  console.log("Isso não é um ano válido.");
} else {
  const bissexto = (ano % 4 === 0 && ano % 100 !== 0) || ano % 400 === 0;
  const dias = bissexto ? 366 : 365; 

  console.log(`${ano} é bissexto: ${bissexto}`);
  console.log(`${ano} tem ${dias} dias.`);
}
// Testes: 2024 -> sim, 1900 -> não, 2000 -> sim, 2026 -> não
