const btnVoltarJuros = document.getElementById("btn-voltar-juros");
const btnLimpar = document.getElementById("btn-limpar");
const formJuros = document.getElementById("form-juros");

// Inputs
const valorInicial = document.getElementById("inicial");
const valorMensal = document.getElementById("mensal");
const taxaDeJuros = document.getElementById("taxa");
const inputMeses = document.getElementById("meses");

// Outputs (estavam faltando)
const outTotalInvestido = document.getElementById("total-investido");
const outTotalJuros = document.getElementById("total-juros");
const outValorFinal = document.getElementById("valor-final");

btnVoltarJuros.addEventListener("click", () => {
  location.href = "../index.html";
});

formJuros.addEventListener("submit", (event) => {
  event.preventDefault();

  // Usando exatamente os nomes das variáveis declaradas no topo
  const aplicacaoInicial = lerNumeroUniversal(valorInicial.value) || 0;
  const aplicacaoMensal = lerNumeroUniversal(valorMensal.value) || 0;
  const taxaMensal = lerNumeroUniversal(taxaDeJuros.value) || 0;
  const qtdMeses = parseInt(inputMeses.value, 10) || 0;

  const taxaDecimal = taxaMensal / 100;
  let valorFinal = 0;

  if (taxaDecimal === 0) {
    valorFinal = aplicacaoInicial + aplicacaoMensal * qtdMeses;
  } else {
    const fator = Math.pow(1 + taxaDecimal, qtdMeses);
    const montanteInicial = aplicacaoInicial * fator;
    const montanteMensal = aplicacaoMensal * ((fator - 1) / taxaDecimal);
    valorFinal = montanteInicial + montanteMensal;
  }

  const totalInvestido = aplicacaoInicial + aplicacaoMensal * qtdMeses;
  const totalJuros = valorFinal - totalInvestido;

  outTotalInvestido.textContent = formatarNumeroBR(totalInvestido);
  outTotalJuros.textContent = formatarNumeroBR(totalJuros);
  outValorFinal.textContent = formatarNumeroBR(valorFinal);
});

btnLimpar.addEventListener("click", () => {
  outTotalInvestido.textContent = "R$ 0,00";
  outTotalJuros.textContent = "R$ 0,00";
  outValorFinal.textContent = "R$ 0,00";
  formJuros.reset();
});
