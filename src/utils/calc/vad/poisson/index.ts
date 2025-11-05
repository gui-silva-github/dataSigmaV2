export function calcDesvioPadraoPoisson(mean: number): number {
	const desDefault = Math.sqrt(mean)

	return Number(desDefault.toFixed(2))
}

export function calcCoeficienteVariacaoPoisson(desvioPadrao: number, media: number): number {
	const coeficiente = (100 * desvioPadrao) / media

	return Number(coeficiente.toFixed(2))
}

export function calculatePoisonResults(average: number, x: number, operator: string): number {
	const lambda: number = average;

	const factorial = (n: number): number => {
		if (n == 0 || n == 1) return 1;
		return n * factorial(n - 1);
	}

	const calcProb = (x: number): number => (lambda ** x) * (Math.E ** -lambda) / factorial(x);

	let probability = 0;
	switch (operator) {
		case '=':
			probability = calcProb(x);
			break;

		case '<':
			for (let i = 0; i < x; i++) probability += calcProb(i);
			break;

		case '<=':
			for (let i = 0; i <= x; i++) probability += calcProb(i);
			break;

		case '>':
			for (let i = 0; i <= x; i++) probability += calcProb(i);
			probability = 1 - probability;
			break;

		case '>=':
			for (let i = 0; i < x; i++) probability += calcProb(i);
			probability = 1 - probability;
			break;

		default:
			break;
	}

	return probability * 100;
}