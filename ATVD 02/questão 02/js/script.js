//Pegando os elementos do DOM
const formDados = document.querySelector('#formulario-divisores');
const divResultado = document.querySelector('#resultado');

formDados.addevtListener('submit', function(event)  {
    event.preventDefault();

    const form-num = new FormData(formDados);

    let num = parseInt(form-num.get('num'));

    let divisores = [];

    for(let i = 1; i <= num; i++) {
        if(num % i === 0) {
            divisores.push(i);
        }
    }

    divResultado.innerHTML = `Os divisores de ${num} são: ${divisores.join(', ')}`;
});
