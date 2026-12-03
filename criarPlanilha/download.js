const bntVoltar = document.getElementById("btn-voltar-download");
const bntExportarPlanilha = document.getElementById("btn-exportar-planilha");

bntVoltar.addEventListener("click", () => {
  location.href = "../criarPlanilha/planilhaPersonalizada.html"
});
	
	const  filtrarSaida = lancamentos.filter((e) => e.tipo === "saida");
	
	
	const filtrarEntrada = lancamentos.filter((e) => e.tipo === "entrada");
	
	console.log(filtrarSaida);
	console.log(filtrarEntrada);
	
	const formatarSaida = filtrarSaida.map((e) => [e.nome, e.valor, e.dataInicio, e.dataFim])
	
	const formatarEntrada = filtrarEntrada.map((e) => [e.nome, e.valor, e.dataInicio, e.dataFim])
	
	console.log(formatarSaida);
	console.log(formatarEntrada);

bntExportarPlanilha.addEventListener("click", async() => {
	const wb = new ExcelJS.Workbook()
	const financas = wb.addWorksheet("Minha Planilha")
	financas.addRows(formatarSaida)
	financas.addRow()
	financas.addRows(formatarEntrada)
	});

