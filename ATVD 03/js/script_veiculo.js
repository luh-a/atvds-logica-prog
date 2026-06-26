import {calcularIPVA} from './script_calculo.js';

const formVeiculo = document.querySelector('#formulario-cadVeiculo');
const divResultado = document.querySelector('#resultado');

formVeiculo.addEventListener('submit', function(event) {
    event.preventDefault();

    const marca = document.querySelector('#marca').value;
    const modelo = document.querySelector('#modelo').value;
    const ano = parseInt(document.querySelector('#ano').value);
    const valor = parseFloat(document.querySelector('#valor').value);

    const combustivel = document.querySelector('input[name="combustivel"]:checked').value;

    const resultado = calcularIPVA(valor, combustivel, ano);

    const novoVeiculo = document.createElement('div');
    novoVeiculo.innerHTML = `
        <p>Marca: ${marca}</p>
        <p>Modelo: ${modelo}</p>
        <p>Idade: ${resultado.idade}</p>
        <p>Seguro: R$ ${resultado.seguro.toFixed(2)}</p>
        <p>IPVA: R$ ${typeof resultado.ipva === 'string' ? resultado.ipva : resultado.ipva.toFixed(2)}</p>
    `;

    divResultado.appendChild(novoVeiculo);

    formVeiculo.reset();
});
