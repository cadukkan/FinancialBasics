window.addEventListener("DOMContentLoaded", renderizarTabela);

function converterValor(texto) {
    texto = texto.trim();
    if (texto.includes(",")) {
        // formato brasileiro: ponto é milhar, vírgula é decimal
        texto = texto.replaceAll(".", "").replace(",", ".");
    }
    return parseFloat(texto);
}

//Botões pagina
const btnAddSaida = document.getElementById("btn-add-saida");
const btnAddEntrada = document.getElementById("btn-add-entrada");
const btnVoltarHubPersonalizada = document.getElementById("btn-voltar-hub-personalizada");
const btnBaixarPlanilha = document.getElementById("btn-baixar-planilha");
//Botões formulario
const btnCancelarSaida = document.getElementById("btn-cancelar-saida");
const btnCancelarEntrada = document.getElementById("btn-cancelar-entrada");
//Botões tabela
const btnBaixarJson = document.getElementById("btn-baixar-json");

//Interface
const modalSaida = document.getElementById("modal-saida");
const modalEntrada = document.getElementById("modal-entrada");
const formSaida = document.getElementById("form-saida");
const formEntrada = document.getElementById("form-entrada");

//Função pagina planilha personalizada
btnVoltarHubPersonalizada.addEventListener("click", () => {
    location.href = "../index.html"
});

btnBaixarPlanilha.addEventListener("click", () => {
    location.href = "../criarPlanilha/download.html"
});
 
//função formularios add entrada e saida
btnAddEntrada.addEventListener("click", () => {
    modalEntrada.showModal();
});

btnCancelarEntrada.addEventListener("click", () => {
    formEntrada.reset();//limpa os campos
    modalEntrada.close();//fecha o formulario
})

btnAddSaida.addEventListener("click", () => {
    modalSaida.showModal();
});

btnCancelarSaida.addEventListener("click", () => {
    formSaida.reset();//limpa os campos
    modalSaida.close();//fecha o formulario
})

//Salvar JSON
btnBaixarJson.addEventListener("click", () => {
    const jsonSalvo = sessionStorage.getItem("lancamentos");

    if (!jsonSalvo || jsonSalvo === "[]") {
        alert("Não há lançamentos para baixar.");
        return;
    }

    const blob = new Blob([jsonSalvo], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "planilha-lancamentos.json";
    link.click();

    URL.revokeObjectURL(url);
});

// ENTRADA
formEntrada.addEventListener('submit', (event) => {
    event.preventDefault();

// Converte vírgula em ponto (e remove pontos de milhar, caso o usuário digite 1.500,50)
    const valorFormatado = dadosEntrada.get('valor-entrada')
        .replace(/\./g, '')
        .replace(',', '.');


    const lancamento = {
        id: crypto.randomUUID(),
        tipo: "entrada",
        nome: dadosEntrada.get('nome-entrada'),
        valor: converterValor(dadosEntrada.get('valor-entrada')), dadosEntrada.get('data-inicio-entrada'),
        dataFim: dadosEntrada.get('data-fim-entrada')
    };

    if (lancamento.dataInicio > lancamento.dataFim) {
        alert('A data de início não pode ser superior à data de fim');
        return;
    }

    lancamentos.push(lancamento);

    console.log("DADOS SALVOS:", lancamentos);

    renderizarTabela();
    formEntrada.reset();
    modalEntrada.close();
    sessionStorage.setItem("lancamentos", JSON.stringify(lancamentos));
});


// SAÍDA
formSaida.addEventListener('submit', (event) => {
    event.preventDefault();

// Converte vírgula em ponto (e remove pontos de milhar, caso o usuário digite 1.500,50)
    const valorFormatadoSaida = dadosSaida.get('valor-saida')
        .replace(/\./g, '')
        .replace(',', '.');

    const lancamento = {
        id: crypto.randomUUID(),
        tipo: "saida",
        nome: dadosSaida.get('nome-saida'),
        valor: converterValor(dadosSaida.get('valor-saida'))
        dataInicio: dadosSaida.get('data-inicio-saida'),
        dataFim: dadosSaida.get('data-fim-saida')
    };

    if (lancamento.dataInicio > lancamento.dataFim) {
        alert('A data de início não pode ser superior à data de fim');
        return;
    }

    lancamentos.push(lancamento);

    console.log("DADOS SALVOS:", lancamentos);

    renderizarTabela();
    formSaida.reset();
    modalSaida.close();
    sessionStorage.setItem("lancamentos", JSON.stringify(lancamentos));
});
