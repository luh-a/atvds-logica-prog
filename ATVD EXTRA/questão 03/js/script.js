//Pegando elementos do dom
const formDados = document.querySelector('#formulario-venda')
const divResultado = document.querySelector('#resultado')

//Capturando o evento de submit
formDados.addEventListener('submit', (evt) => {
    evt.preventDefault()

    const form_num = new FormData(formDados)

    const produto = form_num.get('produto')
    const preco = parseFloat(form_num.get('preco').replace(',', '.'))

    /*
    <R$10 lucro = 70%
    >=R$10 e >R$30 lucro = 50%
    >=R$30 e <R$50 lucro = 40%
    >=R$50 lucro = 30%
    */

    if (preco <10){
        const valor_compra = (preco * 0.7) + preco
        divResultado.innerHTML = `O valor da compra do produto (${produto}) é ${valor_compra}`
    } else if (preco >=10 && preco <30){
        const valor_compra = (preco * 0.5) + preco
        divResultado.innerHTML = `O valor da compra do produto (${produto}) é ${valor_compra}`
    } else if (preco >=30 && preco <50){
        const valor_compra = (preco * 0.4) + preco
        divResultado.innerHTML = `O valor da compra do produto (${produto}) é ${valor_compra}`
    } else if (preco >=50){
        const valor_compra = (preco * 0.3) + preco
        divResultado.innerHTML = `O valor da compra do produto (${produto}) é ${valor_compra}`
    }
})