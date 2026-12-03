const lancamentos = JSON.parse(sessionStorage.getItem("lancamentos"))||[];

function renderizarTabela() {
    const tabela = document.getElementById("tabela");

    tabela.innerHTML = "";

    lancamentos.forEach(lancamento => {
        tabela.innerHTML += `
            <tr>
                <td>${lancamento.nome}</td>
                <td>R$ ${lancamento.valor.toFixed(2)}</td>
                <td>${lancamento.dataInicio}</td>
                <td>${lancamento.dataFim}</td>
                <td>${lancamento.tipo}</td>
                <td>
                    <button onclick="duplicarLancamento('${lancamento.id}')">
                        Duplicar
                    </button>

                    <button onclick="removerLancamento('${lancamento.id}')">
                        Excluir
                    </button>
                </td>
            </tr>
        `;
    });
}        
function removerLancamento(id) {
    // Encontra a posição do item que tem esse ID
    const index = lancamentos.findIndex(item => item.id === id);

    if (index !== -1) {
        // Remove 1 item naquela posição
        lancamentos.splice(index, 1);

        // Atualiza o storage e a tela
        sessionStorage.setItem("lancamentos", JSON.stringify(lancamentos));
        renderizarTabela();
    }
}

function duplicarLancamento(id) {
    // Busca o lançamento original pelo ID
    const original = lancamentos.find(item => item.id === id);

    if (original) {
        // Cria uma cópia exata, mas gera um novo ID único
        const copia = {
            ...original,
            id: crypto.randomUUID()
        };

        lancamentos.push(copia);

        // Atualiza o storage e a tela
        sessionStorage.setItem("lancamentos", JSON.stringify(lancamentos));
        renderizarTabela();
    }
}
