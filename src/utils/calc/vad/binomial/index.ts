type vadResults = {
	average: number,
	variance: number,
	deviation: number,
	variationCoefficient: number
	probability: number
}

export function calculateVADResults(space: number, successProbability: number, x?: number, operator?: "=" | "<" | ">" | "<=" | ">="): vadResults {

	if (successProbability > 1) successProbability /= 100;
	const failureProbability = 1 - successProbability;

	const average = space * successProbability;
	const variance = average * failureProbability;
	const deviation = Math.sqrt(variance);
	const variationCoefficient = deviation / average;

	const factorial = (n: number): number => {
		if (n == 0 || n == 1) return 1;

		return n * factorial(n - 1);
	}

	const calcProb = (x: number): number => {
		const combinations = factorial(space) / (factorial(x) * factorial(space - x));
		return combinations * (successProbability ** x) * failureProbability ** (space - x);
	}

	let probability = 0;
	if (x !== undefined && operator) {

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
	}

	let results: vadResults = { average, variance, deviation, variationCoefficient, probability: 0 };
	if (probability > 0) results.probability = probability * 100;

	return results;
}

export function calcMediaBinomial(n: number, p: number): number {
	const media = n * (p / 100)

	return Number(media.toFixed(2))
}

export function calcVarianciaBinomial(n: number, p: number, u: number): number {
	const variancia = n * (p / 100) * u

	return Number(variancia.toFixed(2))
}

export function calcCoeficienteVariacaoBinomial(desvioPadrao: number, media: number): number {
	const coeficiente = (100 * desvioPadrao) / media

	return Number(coeficiente.toFixed(2))
}

export function calculateBinomialResults(space: number, successProbability: number, x: number, operator: string) {
	if (successProbability > 1) successProbability /= 100;
	const failureProbability = 1 - successProbability;

	const factorial = (n: number): number => {
		if (n == 0 || n == 1) return 1;

		return n * factorial(n - 1);
	}

	const calcProb = (x: number): number => {
		const combinations = factorial(space) / (factorial(x) * factorial(space - x));
		return combinations * (successProbability ** x) * failureProbability ** (space - x);
	}

	let probability = 0;
	if (x !== undefined && operator) {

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
	}

	if (probability > 0) probability = probability;

	return probability * 100;
}