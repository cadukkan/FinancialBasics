// ===== 1. REFERÊNCIAS AOS ELEMENTOS =====
// getElementById busca o elemento pelo id e devolve um objeto.
// "const" cria uma variável que não pode ser reatribuída (como "final" em Java).

// Telas
const hub = document.getElementById("hub");
const telaCriarBase = document.getElementById("tela-criar-base");
const telaEditar = document.getElementById("tela-editar");

// Botões Hub
const btnCriarBase = document.getElementById("btn-criarbase");
const btnCriarPersonalizada = document.getElementById("btn-criarpersonalizada");
const btnEditar = document.getElementById("btn-editar");

//Botões editar planilha salva
const btnVoltarEditar = document.getElementById("btn-voltar-editar");

//Botões planilha base
const btnVoltarCriarBase = document.getElementById("btn-voltar-criar-base");

// ===== 2. FUNÇÃO AUXILIAR PARA TROCAR DE TELA =====
// Recebe a tela que deve aparecer e esconde todas as outras.
// "hidden = true" esconde o elemento; "hidden = false" mostra.
function mostrarTela(telaDestino) {
  hub.hidden = true;
  telaCriarBase.hidden = true;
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
  location.href = "criarPlanilha/planilhaPersonalizada.html";
});

btnEditar.addEventListener("click", () => {
  mostrarTela(telaEditar);
});

//CRIAR BASE
btnVoltarCriarBase.addEventListener("click", () => {
  mostrarTela(hub);
});

//EDITAR PLANILHA SALVA
btnVoltarEditar.addEventListener("click", () => {
  mostrarTela(hub);
});

//SALVAR DADOS PREENCHIDOS





