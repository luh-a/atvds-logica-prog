//Pegando elementos do dom
const formDados = document.querySelector('#formulario-numero')
const divResultado = document.querySelector('#resultado')

//Capturando o evento de submit
formDados.addEventListener('submit', (evt) => {
    evt.preventDefault()

    const form_num = new FormData(formDados)

    const num = form_num.get('numero')

    if (num % 3 === 0 && num % 7 === 0){
        divResultado.innerHTML = `O número é divisível por 3 e 7`
    } else {
        divResultado.innerHTML = `O número não é divisível por 3 e 7`
    }
})