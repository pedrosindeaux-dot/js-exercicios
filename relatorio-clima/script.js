

const temperaturas = [28, 31, 25, 33, 30, 27, 36, 55];

let media = 0;
let soma = 0;
let quantidadeDias = 0;
let maiorTemperatura = 0;

for (let i =0; i<temperaturas.length; i++){
soma = soma + temperaturas[i];
    if (temperaturas [i] > 30){
        quantidadeDias = quantidadeDias +1
    }

    if (temperaturas [i] > maiorTemperatura){
        maiorTemperatura = temperaturas[i];
    }

}

media = soma / temperaturas.length;


alert(
    `
    Relatório da Semana:
    Média da semana: ${media.toFixed(0)}°C
    Dias acima de 30°C: ${quantidadeDias} dias.
    Maior temperatura: ${maiorTemperatura}°C
    `
)