import { tabelaNormalDistribution } from "../../../../data/tableNormalDistribution"

export const calcProbabilityNormalData1 = (mean: number, size: number, desDefault: number, x: number, operator: string): number => {
    if (desDefault <= 0) return 0

    if (operator === '=') return 0

    const sqrt = Math.sqrt(size)
    const minus = x - mean;
    const firstValue = minus * sqrt
    const secondValue = Math.abs(firstValue / desDefault)

    const calcSecondValue = Number((firstValue / desDefault).toFixed(2))

    const zIndex = secondValue.toFixed(2)

    if (zIndex === '0.00') {
        if (operator === '<' || operator === '<=' || operator === '>' || operator === '>=') {
            return 50.00
        }
    }

    const foundEntry = tabelaNormalDistribution.find(
        entry => entry.label === zIndex
    )

    if (foundEntry) {
        let cumulativeProb = foundEntry ? foundEntry.value : 0

        if (
            ((operator === '>' || operator === '>=') && (calcSecondValue > 0)) 
            ||
            ((operator === '<' || operator === '<=') && (calcSecondValue < 0))
        ){
            cumulativeProb = 1 - cumulativeProb
            return cumulativeProb * 100
        } else if (
            ((operator === '<' || operator === '<=') && (calcSecondValue > 0))
            ||
            ((operator === '>' || operator === '>=') && (calcSecondValue < 0))
        ){
            return cumulativeProb * 100
        }
        return 0
    } else {
        const valueZ = normalProbability(mean, desDefault, x, operator)
        if (valueZ > 0 && valueZ < 0.5){
            return 0
        } else {
            return 100
        } 
    }
}

export const normalProbability = (mean: number, desDefault: number, x: number, operator: string): number => {

    if (desDefault <= 0) throw new Error("O desvio padrão deve ser positivo.");

    const erf = (x: number) => {
        const a1 = 0.254829592;
        const a2 = -0.284496736;
        const a3 = 1.421413741;
        const a4 = -1.453152027;
        const a5 = 1.061405429;
        const p = 0.3275911;

        const sign = (x < 0) ? -1 : 1;
        x = Math.abs(x);

        const t = 1.0 / (1.0 + p * x);
        const y = 1.0 - ((((a5 * t + a4) * t + a3) * t + a2) * t + a1) * t * Math.exp(-x * x);

        return sign * y;
    };


    const standardNormalCDF = (z: number) => 0.5 * (1 + erf(z / Math.sqrt(2)));

    const z = (value: number) => (value - mean) / desDefault;
    switch (operator) {

        case '<=':
        case '<':
            const z_le = z(x);
            return standardNormalCDF(z_le);

        case '>=':
        case '>':
            const z_ge = z(x);
            return 1 - standardNormalCDF(z_ge);

        default:
            throw new Error(`Operação inválida: ${operator}`);
    }
}

export const calcProbabilityNormalData2 = (mean: number, size: number, desDefault: number, x: number, x2: number, firstOperator: string, secondOperator: string): number => {
    if (desDefault <= 0) return 0

    if (firstOperator === '=' || secondOperator === '=') return 0

    const sqrt = Math.sqrt(size)

    const minus1 = x - mean;
    const firstValue1 = minus1 * sqrt
    const secondValue1 = Math.abs(firstValue1 / desDefault)

    const minus2 = x2 - mean;
    const firstValue2 = minus2 * sqrt
    const secondValue2 = Math.abs(firstValue2 / desDefault)

    const calcSecondValue1 = Number((firstValue1 / desDefault).toFixed(2))
    const calcSecondValue2 = Number((firstValue2 / desDefault).toFixed(2))

    const zIndex1 = secondValue1.toFixed(2)
    const zIndex2 = secondValue2.toFixed(2)

    let cumulativeProb1
    let cumulativeProb2

    if (zIndex1 === '0.00') {
        if (firstOperator === '<' || firstOperator === '<=' || firstOperator === '>' || firstOperator === '>=') {
            cumulativeProb1 = 50.00
        }
    }

    if (zIndex2 === '0.00') {
        if (secondOperator === '<' || secondOperator === '<=' || secondOperator === '>' || secondOperator === '>=') {
            cumulativeProb2 = 50.00
        }
    }

    const foundEntry1 = tabelaNormalDistribution.find(
        entry => entry.label === zIndex1
    )

    const foundEntry2 = tabelaNormalDistribution.find(
        entry => entry.label === zIndex2
    )

    if (foundEntry1) {
        cumulativeProb1 = foundEntry1 ? foundEntry1.value : 0

        if (
            ((firstOperator === '<' || firstOperator === '<=') && (calcSecondValue1 < 0))
        ){
            cumulativeProb1 *= 100
        } else if (
            ((firstOperator === '<' || firstOperator === '<=') && (calcSecondValue1 > 0))
        ){
            cumulativeProb1 *= 100
        }
    } else {
        const valueZ = normalProbability(mean, desDefault, x, firstOperator)
        if (valueZ > 0 && valueZ < 0.5){
            cumulativeProb1 = 0.0
        } else {
            cumulativeProb1 = 100
        } 
    }

    if (foundEntry2) {
        cumulativeProb2 = foundEntry2 ? foundEntry2.value : 0

        if (
            ((secondOperator === '<' || secondOperator === '<=') && (calcSecondValue2 < 0))
        ){
            cumulativeProb2 *= 100
        } else if (
            ((secondOperator === '<' || secondOperator === '<=') && (calcSecondValue2 > 0))
        ){
            if (calcSecondValue2 > 0 && calcSecondValue1 < 0){
                cumulativeProb2 = cumulativeProb2 - 1
                cumulativeProb2 *= 100
            } else {
                cumulativeProb2 *= 100
            }
        }
    } else {
        const valueZ = normalProbability(mean, desDefault, x2, secondOperator)
        if (valueZ > 0 && valueZ < 0.5){
            cumulativeProb2 = 0.0
        } else {
            cumulativeProb2 = 100
        } 
    }

    let probabilityNormal

    if (calcSecondValue2 > 0 && calcSecondValue1 < 0){
        probabilityNormal = Math.abs(cumulativeProb1 + cumulativeProb2)
    } else {
       probabilityNormal = Math.abs(cumulativeProb1 - cumulativeProb2)
    }

    return probabilityNormal
}