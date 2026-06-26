const formPessoa = document.querySelector('#formulario-pessoa');
const divResultado = document.querySelector('#resultado');
const btnFinalizar = document.querySelector('#btn-finalizar');

let feminino = 0
let masculino = 0
let paricipantes = 0

let somaRendaH = 0
let somaRendaM = 0

let rendaEntre1000e3000M = 0

let acima2000H = 0
let acima2000M = 0

formPessoa.addEventListener('submit', function (event) {
    event.preventDefault();

    const dados = new FormData(formPessoa);

    const idade = parseInt(dados.get('idade'));
    const renda = parseFloat(dados.get('renda'));
    const sexo = dados.get('sexo');

    paricipantes++

    /*
        Qt participantes
        média renda H
        renda M entre 1000 e 3000
        percentual H e M, renda >=2000
    */
   
    if(sexo === 'M'){
        masculino++
        somaRendaH+=renda
        if(renda >= 2000){
            acima2000H++
        }
    } else if(sexo === 'F'){
        feminino++
        somaRendaM+=renda
        if(renda >= 2000){
            acima2000M++
        }
        if(renda >= 1000 && renda <= 3000){
            rendaEntre1000e3000M++
        }
    }

    divResultado.innerHTML = `<p>Participante cadastrado com sucesso!</p>`;

    formPessoa.reset();

    console.log(paricipantes)
})

btnFinalizar.addEventListener('click', function () {

    const mediaRendaH = somaRendaH > 0 ? (somaRendaH / masculino) : 0;
    const percentualH = masculino > 0 ? (acima2000H / masculino) * 100 : 0;
    const percentualM = feminino > 0 ? (acima2000M / feminino) * 100 : 0;

    divResultado.innerHTML = `
        <p>Quantidade de participantes: ${paricipantes}</p>
        <p>Média de renda dos homens: R$ ${mediaRendaH.toFixed(2)}</p>
        <p>Percentual de homens com renda >= R$ 2000: ${percentualH.toFixed(2)}%</p>
        <p>Percentual de mulheres com renda >= R$ 2000: ${percentualM.toFixed(2)}%</p>
        <p>Quantidade de mulheres com renda entre R$ 1000 e R$ 3000: ${rendaEntre1000e3000M}</p>
    `;
})