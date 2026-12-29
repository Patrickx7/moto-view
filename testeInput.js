const readline = require('node:readline')

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

rl.question('Quantos km sua moto possui? ', (km) => {
    console.log(`Sua moto está com ${km} km`)
    console.log(Number(km) + 1000)
    rl.close()
})