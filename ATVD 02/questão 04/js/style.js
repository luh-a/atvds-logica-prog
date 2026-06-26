const formPessoa = document.querySelector('#formulario-pessoa');
const divResultado = document.querySelector('#resultado');

let contador = 0
let feminino = 0
let masculino = 0
let menorIdade = 0
let mais65 = 0
let entre18e65 = 0

formPessoa.addEventListener('submit', function (event) {
    event.preventDefault();

    const dados = new FormData(formPessoa);

    const nome = dados.get('nome');
    const idade = dados.get('idade');
    const sexo = dados.get('sexo');

    contador++

    /* -18 anos
        +65 anos
        entre 18 e 65 anos
        mulheres
        homens
    */

    console.log(contador)

    if (idade < 18) {
        menorIdade++
        console.log(menorIdade)

    } else if (idade > 65) {
        mais65++
        console.log(mais65)

    } else if (idade <= 18 && idade >= 65) {
        entre18e65++
        console.log(entre18e65)

    } 
    
    if (sexo === "F") {
        feminino++
        console.log(feminino)

    } else if (sexo === "M") {
        masculino++
        console.log(masculino)

    } 
    
    if (contador == 3) {

        divResultado.innerHTML = `${menorIdade} tem 18 anos <br> ${mais65} tem +65 anos <br> ${entre18e65} tem entre 18 e 65 anos <br> ${feminino} é(são) mulher(es) <br> ${masculino} é(são) homem(ns)`
    }


})