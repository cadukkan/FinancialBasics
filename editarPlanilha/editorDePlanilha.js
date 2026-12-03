const btnVoltarEditar = document.getElementById("btn-voltar-editar");
const btnImportar = document.getElementById("btn-importar-json");
const aceitarJSON = document.getElementById("input-arquivo")


btnVoltarEditar.addEventListener("click", () => {
  location.href= "../index.html"
});

btnImportar.addEventListener("click", () => {
	aceitarJSON.click()
	});

aceitarJSON.addEventListener("change", (event) => {
	const planilhaJSON = event.target.files[0];
	if (!planilhaJSON) return;
	planilhaJSON.text()
		.then((texto) => {
			const importado = JSON.parse(texto)
			
			lancamentos.push(...importado)
			sessionStorage.setItem("lancamentos", JSON.stringify(lancamentos));
			aceitarJSON.value = "";
			location.href = "../criarPlanilha/planilhaPersonalizada.html"
		
		})
		.catch(() => { alert("Arquivo JSON inválido!"); })
	});
