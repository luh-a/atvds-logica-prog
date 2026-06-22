//Pegando os elementos do DOM
const formDados = document.querySelector('#formulario-divisores');
const divResultado = document.querySelector('#resultado');

//Capturando o evento de submit do formulário
formDados.addEventListener('submit', function(event)  {
    //Evita o envio do formulário
    event.preventDefault();

    //Criando um objeto FormData para capturar os dados do formulário
    const form_num = new FormData(formDados);

    let num = parseInt(form_num.get('num'));

    //Criando um array para armazenar os divisores
    let divisores = [];

    //Calculando os divisores
    for(let i = 1; i <= num; i++) {
        if(num % i === 0) {
            divisores.push(i);
        }
    }
