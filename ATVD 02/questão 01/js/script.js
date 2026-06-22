const divResultado = document.querySelector('#resultado')

    let contador = 0

    for (i = 1; i <= 1000; i++){
        if (i % 7 === 0){
            contador ++
        }
    }
    divResultado.innerHTML = `Divisores de 7 do 1 a 1000 = ${contador}`