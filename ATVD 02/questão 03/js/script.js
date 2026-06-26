const formPessoas = document.querySelector('#formulario-doador')
const divResultado = document.querySelector('#resultado')

let contador = 0
let podeDoar = 0
let naoPode = 0

formPessoas.addEventListener('submit', function(event){
    event.preventDefault();

    const dados = new FormData(formPessoas);

    const peso = dados.get('peso');
    const idade = dados.get('idade');

    contador++;

    /* entre 18 e 60 anos
        e com +50 kg
    */
   if(idade >= 18 && idade <= 60 && peso >50){
    podeDoar++

    divResultado.innerHTML = `Pode doar`

   } else {
    naoPode++

    divResultado.innerHTML = `Não pode doar`

   }

    if(contador == 12){
        divResultado.innerHTML = `${podeDoar} pessoa(s) pode(m) doar, ${naoPode} pessoa(s) não pode(m) doar`
    }
})