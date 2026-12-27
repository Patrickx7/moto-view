const ultimaTroca = 35000
const intervaloTroca = 3000
const kmAtual = 38800

let proximaTroca = ultimaTroca + intervaloTroca;

console.log(proximaTroca)

let trocaDeOleo = proximaTroca - kmAtual;

if (trocaDeOleo > 0) {
    console.log(`Faltam ${trocaDeOleo} km para a próxima troca de óleo!`)
} else if (trocaDeOleo == 0) {
    console.log('Sua troca de óleo esta prestes a vencer, troque imediatamente o seu óleo, ou podera ter problemas com o motor!')
} else {
    console.log(`Sua troca de óleo venceu! está andando com óleo ruim á ${Math.abs(trocaDeOleo)} km!`)
}