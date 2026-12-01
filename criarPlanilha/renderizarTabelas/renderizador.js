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