//Pegando elementos do dom
const formDados = document.querySelector('#formulario-notas')
const divResultado = document.querySelector('#resultado')

//Capturando o evento de submit
formDados.addEventListener('submit', (evt) => {
    evt.preventDefault()

    const form_num = new FormData(formDados)

    let nome = parseFloat(form_num.get('nome').replace(',', '.'))
    let nota1 = parseFloat(form_num.get('nota1').replace(',', '.'))
    let nota2 = parseFloat(form_num.get('nota2').replace(',', '.'))
    let nota3 = parseFloat(form_num.get('nota3').replace(',', '.'))

    // >=6 aprovado, <6 reprovado
    let media = parseFloat(nota1 + nota2 + nota3) / 3

    if(media >= 6){
        divResultado.innerHTML = `Sua média é: ${media.toFixed(2).replace('.', ',')}, você está Aprovado`
    } else {
        divResultado.innerHTML = `Sua média é: ${media.toFixed(2).replace('.', ',')}, você está Reprovado`
    }
})