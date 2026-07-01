export function calcularIPVA(valor, combustivel, ano) {
    const anoAtual = new Date().getFullYear();
    const idade = anoAtual - ano;

    // valor fixo seguro = 10% do valor do carro
    const seguro = valor * 0.10;

    //IPVA 
    let ipva = 0;
    if (idade > 20) {
        ipva = "Isento";
    } else {
        const taxaIPVA = {gasolina: 0.20, etanol: 0.15, biocombustivel: 0.10, hibrido:0.08, eletrico: 0.02};
        ipva = valor * (taxaIPVA[combustivel] || 0);
    }
    
    return { idade, seguro, ipva };
}