const ultimaTroca = 35000
const intervaloTrocaUsuario = 0
const kmAtual = 38800
const intervaloTrocaManual = 5000

let intervaloTroca

if(intervaloTrocaUsuario > 0) {
    intervaloTroca = intervaloTrocaUsuario
} else {
    intervaloTroca = intervaloTrocaManual
}

let proximaTroca = calcularProximaTroca(ultimaTroca, intervaloTroca);

console.log(proximaTroca)

let trocaDeOleo = proximaTroca - kmAtual;

if (trocaDeOleo > 500) {
    console.log(`Faltam ${trocaDeOleo} km para a próxima troca de óleo!`)
} else if (trocaDeOleo > 0) {
    console.log(`Atenção: Faltam ${trocaDeOleo} km para troca de óleo. Já vale agendar!`)
} else {
    console.log(`Sua troca de óleo venceu! está andando com óleo ruim á ${Math.abs(trocaDeOleo)} km!`)
}

function calcularProximaTroca (ultimaTroca, intervaloTroca){
    return ultimaTroca + intervaloTroca
}