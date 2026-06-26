const formDados = document.querySelector('#formulario-divisores')
const divResultado = document.querySelector('#resultado')

formDados.addEventListener('submit', function(event){
    event.preventDefault();

    const form_num = new FormData(formDados);

    let num = parseInt(form_num.get('numero'));

    for(i = 0; i <= num; i++){
        if(num % i == 0){
            console.log(i)
            divResultado.innerHTML += `${i} <br>` 
        }
    }

})
