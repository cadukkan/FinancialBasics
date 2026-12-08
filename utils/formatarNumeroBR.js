// Transforma Number (1200.5) em texto formatado ("1.200,50")
function formatarNumeroBR(valor) {
  return valor.toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}
