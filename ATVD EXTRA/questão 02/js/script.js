//Pegando elementos do dom
const formDados = document.querySelector('#formulario-usuario')
const divResultado = document.querySelector('#resultado')

//Capturando o evento de submit
formDados.addEventListener('submit', (evt) => {
    evt.preventDefault()

    const form_num = new FormData(formDados)

    const usuario = form_num.get('codigo_acesso')
    const senha = form_num.get('senha')

    if (usuario === 'ABCD1234' && senha === '1234'){
        divResultado.innerHTML = `ACESSO PERMITIDO`
    } else {
        divResultado.innerHTML = `ACESSO NEGADO`
    }
})