// ===== 1. REFERÊNCIAS AOS ELEMENTOS =====
// getElementById busca o elemento pelo id e devolve um objeto.
// "const" cria uma variável que não pode ser reatribuída (como "final" em Java).

// Telas
const hub = document.getElementById("hub");
const telaCriarBase = document.getElementById("tela-criar-base");
const telaCriarPersonalizada = document.getElementById("tela-criar-personalizada");
const telaEditar = document.getElementById("tela-editar");
const modalSaida = document.getElementById("modal-saida");
const modalEntrada = document.getElementById("modal-entrada");
const formSaida = document.getElementById("form-saida");
const formEntrada = document.getElementById("form-entrada");

// Botões Hub
const btnCriarBase = document.getElementById("btn-criarbase");
const btnCriarPersonalizada = document.getElementById("btn-criarpersonalizada");
const btnEditar = document.getElementById("btn-editar");

//Botões editar planilha salva
const btnVoltarEditar = document.getElementById("btn-voltar-editar");

//Botões planilha base
const btnVoltarCriarBase = document.getElementById("btn-voltar-criar-base");

//Botões planilha personalizada
const btnVoltarCriarPersonalizada = document.getElementById("btn-voltar-criar-personalizada");
const btnCancelarSaida = document.getElementById('btnCancelarSaida');
const btnCancelarEntrada = document.getElementById('btnCancelarEntrada');
const btnAddSaida = document.getElementById("btn-add-saida")
const btnAddEntrada = document.getElementById("btn-add-entrada")

// ===== 2. FUNÇÃO AUXILIAR PARA TROCAR DE TELA =====
// Recebe a tela que deve aparecer e esconde todas as outras.
// "hidden = true" esconde o elemento; "hidden = false" mostra.
function mostrarTela(telaDestino) {
  hub.hidden = true;
  telaCriarBase.hidden = true;
  telaCriarPersonalizada.hidden = true;
  telaEditar.hidden = true;

  telaDestino.hidden = false;
}


// ===== 3. EVENTOS DE CLIQUE =====
// addEventListener("click", função) registra o que acontece no clique
// (parecido com assinar um evento em C#, ou um ActionListener em Java).
// "() => { ... }" é uma função anônima (arrow function), como uma lambda.

//HUB
btnCriarBase.addEventListener("click", () => {
  mostrarTela(telaCriarBase);
});

btnCriarPersonalizada.addEventListener("click", () => {
  mostrarTela(telaCriarPersonalizada);
});

btnEditar.addEventListener("click", () => {
  mostrarTela(telaEditar);
});

//CRIAR BASE
btnVoltarCriarBase.addEventListener("click", () => {
  mostrarTela(hub);
});

//CRIAR PESONALIZADA
btnVoltarCriarPersonalizada.addEventListener("click", () => {
  mostrarTela(hub);
});

btnAddSaida.addEventListener("click", () => {
    modalSaida.showModal();
})
  btnCancelarSaida.addEventListener('click', () => {
    formSaida.reset(); // Limpa os campos
    modalSaida.close();
});

//EDITAR PLANILHA SALVA
btnVoltarEditar.addEventListener("click", () => {
  mostrarTela(hub);
});

//SALVAR DADOS PREENCHIDOS

const lancamentoSaidas = [];

formSaida.addEventListener('submit', (event) => {
    const dadosSaida = new FormData(formSaida);

    const cadastroSaida = {
        id:crypto.randomUUID(),
        nomeSaida: dadosSaida.get('nome-saida'),
        valorSaida: parseFloat(dadosSaida.get('valor-saida')),
        dataInicioSaida: dadosSaida.get('inicio-saida'),
        dataFimSaida: dadosSaida.get('fim-saida')

    };
    //VALIDAÇÃO DA DATA
    if (cadastroSaida.dataInicioSaida > cadastroSaida.dataFimSaida ) {
        event.preventDefault();
        alert('A data de fim não pode ser menor que a data de inicio!');
        return;
    }

    lancamentoSaidas.push(cadastroSaida);

    console.log("DADOS SALVOS:\n", lancamentoSaidas);

    renderizarSaidas();
    formSaida.reset();
});

function renderizarSaidas() {
    const tabela = document.getElementById("tabela-saidas");

    tabela.innerHTML = "";

    lancamentoSaidas.forEach(saida => {
        tabela.innerHTML += `
            <tr>
                <td>${saida.nomeSaida}</td>
                <td>R$ ${saida.valorSaida.toFixed(2)}</td>
                <td>${saida.dataInicioSaida}</td>
                <td>${saida.dataFimSaida}</td>
                <td>
                    <button onclick="duplicarSaida('${saida.id}')">
                        Duplicar
                    </button>

                    <button onclick="removerSaida('${saida.id}')">
                        Excluir
                    </button>
                </td>
            </tr>
        `;
    });
}


