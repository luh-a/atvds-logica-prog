//Pegando elementos do dom
const formDados = document.querySelector('#formulario-combustivel')
const divResultado = document.querySelector('#resultado')

//Capturando o evento de submit
formDados.addEventListener('submit', (evt) => {
    evt.preventDefault()

    const form_num = new FormData(formDados)

    let distancia = parseFloat(form_num.get('distancia').replace(',', '.'))
    let consumo = parseFloat(form_num.get('consumo').replace(',', '.'))
    let preco = parseFloat(form_num.get('preco').replace(',', '.'))
    
 //Distância = 100, consumo = 10km/L, preço = R$10,00
    let combustivel = parseFloat(distancia / consumo)
    let valor = parseFloat(combustivel * preco)

    divResultado.innerHTML = `A quantidade de litros necessários é: ${combustivel.toFixed(2).replace('.', ',')} e o valor total será: ${valor.toFixed(2).replace('.', ',')}`
})