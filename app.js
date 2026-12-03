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


//Botões planilha base

// ===== 3. EVENTOS DE CLIQUE =====
// addEventListener("click", função) registra o que acontece no clique
// (parecido com assinar um evento em C#, ou um ActionListener em Java).
// "() => { ... }" é uma função anônima (arrow function), como uma lambda.

//HUB
btnCriarBase.addEventListener("click", () => {
  location.href = "criarPlanilha/planilhaBase.html"
});

btnCriarPersonalizada.addEventListener("click", () => {
  location.href = "criarPlanilha/planilhaPersonalizada.html"
});

btnEditar.addEventListener("click", () => {
  location.href = "editarPlanilha/editorDePlanilha.html"
});
