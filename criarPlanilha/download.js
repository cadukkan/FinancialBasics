const bntVoltar = document.getElementById("btn-voltar-download");
const bntExportarPlanilha = document.getElementById("btn-exportar-planilha");

bntVoltar.addEventListener("click", () => {
  location.href = "../criarPlanilha/planilhaPersonalizada.html"
});
	
	const  filtrarSaida = lancamentos.filter((e) => e.tipo === "saida");
	
	
	const filtrarEntrada = lancamentos.filter((e) => e.tipo === "entrada");
	
	console.log(filtrarSaida);
	console.log(filtrarEntrada);
	
	const formatarSaida = filtrarSaida.map((e) => [e.nome, e.valor, e.dataInicio, e.dataFim]);
	
	const formatarEntrada = filtrarEntrada.map((e) => [e.nome, e.valor, e.dataInicio, e.dataFim]);
	
	const totalEntrada = filtrarEntrada.reduce((acumulador, itemAtual) => acumulador + itemAtual.valor, 0);
	
	const totalSaida = filtrarSaida.reduce((acumulador, itemAtual) => acumulador + itemAtual.valor, 0);
	
	const resultado = totalEntrada - totalSaida;
	
	console.log(formatarSaida);
	console.log(formatarEntrada);

bntExportarPlanilha.addEventListener("click", async() => {
	const wb = new ExcelJS.Workbook()
	const financas = wb.addWorksheet("Minha Planilha")
	financas.columns = [ { width: 25 }, { width: 20 }, { width: 20 }, { width: 20 } ]
	const cabecalho = financas.addRow(["NOME", "VALOR", "VENCIMENTO", "DATA DE FIM"])
	cabecalho.font = { name: "Roboto", size: 15, bold: true, color: { argb: "FF000000" } }
	cabecalho.eachCell((celula) => { celula.fill = {type: "pattern", pattern: "solid", fgColor: { argb: "FFD3D3D3" } }})
	cabecalho.height = 30;
	cabecalho.alignment = { vertical: "middle", horizontal: "center" }
	
	const linhasSaidas = financas.addRows(formatarSaida)
	linhasSaidas.forEach((linha) => { linha.font = { name: "Calibri", size:13,  bold: true }
	linha.eachCell((celula) => { celula.fill = {type: "pattern", pattern: "solid", fgColor: { argb: "FFFFCDD2" } }})
	linha.height = 24
	linha.alignment = {vertical: "middle", horizontal: "center"}
	});
	
	const mid = financas.addRow(["","","",""])
	mid.eachCell((celula) => { celula.fill = {type: "pattern", pattern: "solid", fgColor: { argb: "FFD3D3D3" } }})
	
	const linhasEntradas = financas.addRows(formatarEntrada)
	linhasEntradas.forEach((linha) => { linha.font = { name: "Calibri",size:13, bold: true }
	linha.eachCell((celula) => { celula.fill = {type: "pattern", pattern: "solid", fgColor: { argb: "FFC8E6C9" } }})
	linha.height = 24
	linha.alignment = {vertical: "middle", horizontal: "center"} 
	});
	
	if (resultado < 0){
	const linhaResultado = financas.addRow(["RESULTADOS = ", resultado])
	linhaResultado.font = {name:"Roboto", size: 15, bold: true}
	linhaResultado.eachCell((celula) => { celula.fill = {type: "pattern", pattern: "solid", fgColor: { argb: "FFFFCDD2" } }})
	} else {
		const linhaResultado = financas.addRow(["RESULTADO   = ", resultado])
		linhaResultado.font = {name:"Roboto", size: 15, bold: true}
		linhaResultado.eachCell((celula) => { celula.fill = {type: "pattern", pattern: "solid", fgColor: { argb: "FFC8E6C9" } }})
		};
	
	financas.eachRow((linha) => {linha.eachCell((celula) => { celula.border = { top: { style: "thin" }, left: { style: "thin" }, bottom: { style: "thin" }, right: { style: "thin" } }})});
	
	const buffer = await wb.xlsx.writeBuffer();
	const blob = new Blob ([buffer], {type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"})
	const url = URL.createObjectURL(blob);
	const link = document.createElement("a");
	link.href = url;
	link.download = "minha-planilha.xlsx";
	link.click();
	URL.revokeObjectURL(url);
	});

