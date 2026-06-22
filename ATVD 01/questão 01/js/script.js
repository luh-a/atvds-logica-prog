//Pegando os elementos do DOM
const formDados = document.querySelector('#formulario-media');
const divResultado = document.querySelector('#resultado');

//Capturando o evento de submit do formulário
formDados.addEventListener('submit', function(event)  {
    //Evita o envio do formulário
    event.preventDefault();

    //Criando um objeto FormData para capturar os dados do formulário
    const form_num = new FormData(formDados);

    let num1 = parseFloat(form_num.get('num1'));
    let num2 = parseFloat(form_num.get('num2'));
    let num3 = parseFloat(form_num.get('num3'));

    //Calculando a média
    let media = parseFloat(num1 + num2 + num3) / parseFloat(3);

    //Exibindo o resultado
    divResultado.innerHTML = `A média dos números é: ${media.toFixed(2).replace('.', ',')}`
});