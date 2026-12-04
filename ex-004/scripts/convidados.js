// ==========================================================================
// A Lista de Convidados 
// ==========================================================================

// Os convidados que já confirmaram (não mudem esta linha)
const convidados = [
    "Keila",
    "Djon",
    "Mariana",
    "Edson",
    "Lina",
    "Dulce"
];

// Escrevam o vosso código por baixo desta linha

//Mostra Konvidadus
function mostrarConvidados() {   
    for (let i = 0; i < convidados.length; i++) {
        console.log(`${i + 1} - ${convidados[i]}`)
    }
    console.log(`Total: ${convidados.length} convidados`);
}

//Formata Nomi
function formatarNome(texto) {
    let nome = texto.trim();

    if (nome === "" || nome === undefined) {

        return "";

    } else {

        nome = nome.toLowerCase();

        const posicao = nome.slice(0, 1).toUpperCase();

        return `${posicao}${nome.slice(1)}`;
    }
}

//Konvidar
function convidar(nome) {
    nome = formatarNome(nome);

    if (nome === null || nome === "") {
        return console.log(`Escrevam um nome.`);
    } else if (convidados.includes(nome)) {
        console.log(`${nome} já está na lista.`)
    } else {
        convidados.push(nome);
        console.log(`${nome} foi convidado(a).`)
    }
}

//Diz-konvida
function desconvidar(nome) {
    nome = formatarNome(nome);
    const posicao = convidados.indexOf(nome);

    if (convidados.includes(nome)) {
        convidados.splice(posicao, 1);
        console.log(`${nome} saiu da lista. `)
    } else {
        console.log(`${nome} não está na lista.`)
    }
}

//Procura pa Letra
function comecamPor(letra) {
   const inicial = formatarNome(letra);

   return convidados.filter((nome) => nome.startsWith(inicial));

}
mostrarConvidados();
convidar("  ana ");
convidar("djon");
convidar("   ");
desconvidar("EDSON");
desconvidar("Rui");
mostrarConvidados();

console.log(`Começam por D: ${comecamPor("d").join(", ")}`);
console.log(`Começam por Z: ${comecamPor("z").length}`);
