const ultimaTroca = 35000
const intervaloTroca = 3000
const kmAtual = 37600

let proximaTroca = ultimaTroca + intervaloTroca;

console.log(proximaTroca)

let trocaDeOleo = proximaTroca - kmAtual;

if (trocaDeOleo > 500) {
    console.log(`Faltam ${trocaDeOleo} km para a próxima troca de óleo!`)
} else if (trocaDeOleo >= 0) {
    console.log(`Atenção: Faltam ${trocaDeOleo} km para troca de óleo. Já vale agendar!`)
} else {
    console.log(`Sua troca de óleo venceu! está andando com óleo ruim á ${Math.abs(trocaDeOleo)} km!`)
}