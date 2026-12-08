// ===== 1. REFERÊNCIAS AOS ELEMENTOS =====
// getElementById busca o elemento pelo id e devolve um objeto.
// "const" cria uma variável que não pode ser reatribuída (como "final" em Java).

// Telas
const hub = document.getElementById("hub");

// Botões Hub
const btnCriarPersonalizada = document.getElementById("btn-criarpersonalizada");
const btnEditar = document.getElementById("btn-editar");
const btnCalcularJuros = document.getElementById("btn-calcular-juros");

//HUB

btnCriarPersonalizada.addEventListener("click", () => {
  location.href = "criarPlanilha/planilhaPersonalizada.html"
});

btnEditar.addEventListener("click", () => {
  location.href = "editarPlanilha/editorDePlanilha.html"
});

btnCalcularJuros.addEventListener("click", () => {
	location.href = "simuladorJurosCompostos/simuladorDeJurosCompostos.html"
});
