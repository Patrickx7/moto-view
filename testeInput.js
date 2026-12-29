const readline = require('node:readline')

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

rl.question('Quantos km sua moto possui? ', (km) => {
    console.log(`Sua moto está com ${km} km`)
    rl.close()
})