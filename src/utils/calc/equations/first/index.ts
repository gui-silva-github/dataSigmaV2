interface RegressaoLinearResultado {
    a: number;
    b: number;
}

export function calcularRegressaoLinear(x: number[], y: number[]): RegressaoLinearResultado {
    const n = x.length;

    let sumX = 0;
    let sumY = 0;
    let sumXY = 0;
    let sumX2 = 0;

    for (let i = 0; i < n; i++) {
        sumX += x[i];
        sumY += y[i];
        sumXY += x[i] * y[i];
        sumX2 += x[i] * x[i];
    }

    const denominatorB = (n * sumX2 - sumX * sumX);
    
    if (denominatorB === 0 || n === 0) {
        return { a: NaN, b: NaN };
    }
    
    const b = (n * sumXY - sumX * sumY) / denominatorB;

    const meanY = sumY / n;
    const meanX = sumX / n;
    const a = meanY - b * meanX;

    return { a, b };
}

export function calcularCoeficienteDeterminacao(x: number[], y: number[]): number {
    const n = x.length;

    let sumX = 0;
    let sumY = 0;
    let sumXY = 0;
    let sumX2 = 0;
    let sumY2 = 0;

    for (let i = 0; i < n; i++) {
        sumX += x[i];
        sumY += y[i];
        sumXY += x[i] * y[i];
        sumX2 += x[i] * x[i];
        sumY2 += y[i] * y[i];
    }

    const numerator = (n * sumXY - sumX * sumY);
    const denominatorX = (n * sumX2 - sumX * sumX);
    const denominatorY = (n * sumY2 - sumY * sumY);

    const denominator = Math.sqrt(denominatorX * denominatorY);
    if (denominator === 0) {
        return 1.0;
    }

    const r = numerator / denominator;

    const r2 = r * r;

    return r2;
}