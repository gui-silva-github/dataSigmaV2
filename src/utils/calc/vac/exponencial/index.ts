export function calcProbabilityExponencialData(desDefault: number, x: number, operator: string): number {
    if (desDefault <= 0) return 0
    if (x < 0) return 0

    const lambda = 1 / desDefault;

    const cdf = (value: number): number => {
        if (value === 0) return 0
        return 1 - Math.exp(-lambda * value)
    }

    let probabilityDecimal: number;

    switch (operator) {
        case '<':
        case '<=':
            probabilityDecimal = cdf(x)
            break;
        case '>':
        case '>=':
            probabilityDecimal = 1 - cdf(x);
            break;
        case '=':
            probabilityDecimal = 0;
            break;
        default:
            return 0;
    }

    const result = probabilityDecimal * 100

    return Number(result.toFixed(2))
}