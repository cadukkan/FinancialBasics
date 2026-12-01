//Botões pagina
const btnAddSaida = document.getElementById("btn-add-saida");
const btnAddEntrada = document.getElementById("btn-add-entrada");
const btnVoltarHubPersonalizada = document.getElementById("btn-voltar-hub-personalizada");
//Botões formulario
const btnCancelarSaida = document.getElementById("btn-cancelar-saida");
const btnCancelarEntrada = document.getElementById("btn-cancelar-entrada");
//Botões tabela
const btnDuplicarSaida = document.getElementById("btn-duplicar-saida");
const btnExcluirSaida = document.getElementById("btn-excluir-saida");

//Interface
const modalSaida = document.getElementById("modal-saida");
const modalEntrada = document.getElementById("modal-entrada");
const formSaida = document.getElementById("form-saida");
const formEntrada = document.getElementById("form-entrada");

//Função pagina planilha personalizada
btnVoltarHubPersonalizada.addEventListener("click", () => {
    location.href = "../index.html"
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

//criar objeto com os dadois inseridos

const lancamentos = [];

// ENTRADA
formEntrada.addEventListener('submit', (event) => {
    event.preventDefault();

    const dadosEntrada = new FormData(formEntrada);

    const lancamento = {
        id: crypto.randomUUID(),
        tipo: "entrada",
        nome: dadosEntrada.get('nome-entrada'),
        valor: parseFloat(dadosEntrada.get('valor-entrada')),
        dataInicio: dadosEntrada.get('data-inicio-entrada'),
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
});


// SAÍDA
formSaida.addEventListener('submit', (event) => {
    event.preventDefault();

    const dadosSaida = new FormData(formSaida);

    const lancamento = {
        id: crypto.randomUUID(),
        tipo: "saida",
        nome: dadosSaida.get('nome-saida'),
        valor: parseFloat(dadosSaida.get('valor-saida')),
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
});
