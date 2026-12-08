function lerNumeroUniversal(valorInput) {
	if(!valorInput) return NaN;
	
	let limpo = valorInput.trim().replace(/[^\d.,-]/g, "");
	const ultimaVirgula = limpo.lastIndexOf(",");
	const ultimoPonto = limpo.lastIndexOf(".");
	
	if (ultimaVirgula > ultimoPonto) {
		limpo = limpo.replace(/\./g,"").replace(",",".");
		} else if (ultimoPonto > ultimaVirgula){
		limpo = limpo.replace(/,/g, "");
		}
		
		return Number(limpo);
	}
