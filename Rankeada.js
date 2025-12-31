let resultadoPartidas = saldoVitorias(35, 13)
function saldoVitorias(vitorias, derrotas) {
return vitorias - derrotas;
}

let nivel;
if (resultadoPartidas <= 10) {
    nivel = "Ferro";
} else if (resultadoPartidas >= 11 && resultadoPartidas <= 20) {
    nivel = "Bronze";
} else if (resultadoPartidas >= 21 && resultadoPartidas <= 50) {
    nivel = "Prata";
} else if (resultadoPartidas >= 51 && resultadoPartidas <= 80) {
    nivel = "Ouro";
} else if (resultadoPartidas >= 81 && resultadoPartidas <= 90) {
    nivel = "Diamante";
} else if (resultadoPartidas >= 91 && resultadoPartidas <= 100) {
    nivel = "Lendário";
} else if (resultadoPartidas >= 101) {
    nivel = "Imortal";
}

console.log (`O Herói tem de saldo de ${resultadoPartidas} e está no nível de ${nivel}`)