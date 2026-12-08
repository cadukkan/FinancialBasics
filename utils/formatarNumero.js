function lerNumeroUniversal(valorInput) {
	if (!valorInput) return NaN;

	let limpo = valorInput.trim().replace(/[^\d.,-]/g, "");
	const ultimaVirgula = limpo.lastIndexOf(",");
	const ultimoPonto = limpo.lastIndexOf(".");
	const soPontosDeMilhar = /^-?[1-9]\d{0,2}(\.\d{3})+$/.test(limpo);

	if (soPontosDeMilhar) {
		// 1.200 -> 1200
		limpo = limpo.replace(/\./g, "");
	} else if (ultimaVirgula > ultimoPonto) {
		// 1.200,50 -> 1200.50
		limpo = limpo.replace(/\./g, "").replace(",", ".");
	} else if (ultimoPonto > ultimaVirgula) {
		// 1,200.50 -> 1200.50
		limpo = limpo.replace(/,/g, "");
	}

	return Number(limpo);
}
