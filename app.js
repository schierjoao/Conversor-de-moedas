// Selecione os elementos do DOM
const valorInput = document.getElementById("valor");
const moedaOrigemSelect = document.getElementById("moedaOrigem");
const moedaDestinoSelect = document.getElementById("moedaDestino");
const resultadoTexto = document.getElementById("resultadoTexto");
const converterBtn = document.getElementById("converterBtn");

// Função para pegar a taxa de câmbio
async function obterTaxaCambio(origem, destino) {
    const apiKey = "9e9fdb16e825dfd391e9d9fa";  // Substitua pela sua chave de API
    const url = `https://v6.exchangerate-api.com/v6/${apiKey}/latest/${origem}`;
    
    const response = await fetch(url);
    const data = await response.json();

    if (data.result === "success") {
        return data.conversion_rates[destino];
    } else {
        throw new Error("Não foi possível obter as taxas de câmbio.");
    }
}

// Função para realizar a conversão
async function converter() {
    const valor = parseFloat(valorInput.value);
    const moedaOrigem = moedaOrigemSelect.value;
    const moedaDestino = moedaDestinoSelect.value;

    if (isNaN(valor) || valor <= 0) {
        resultadoTexto.textContent = "Por favor, insira um valor válido.";
        return;
    }

    try {
        const taxaCambio = await obterTaxaCambio(moedaOrigem, moedaDestino);
        const resultado = (valor * taxaCambio).toFixed(2);
        resultadoTexto.textContent = `${valor} ${moedaOrigem} = ${resultado} ${moedaDestino}`;
    } catch (error) {
        resultadoTexto.textContent = "Erro ao obter a taxa de câmbio.";
    }
}

// Adiciona evento de clique no botão
converterBtn.addEventListener("click", converter);
