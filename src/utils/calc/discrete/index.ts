export function calcModaDadosBrutos(data: number[]): number[] {
    if (!data || data.length === 0) return [];

    const frequencies: { [key: number]: number } = {};
    data.forEach(value => { frequencies[value] = (frequencies[value] || 0) + 1; });

    const Fi = Object.values(frequencies);
    if (Fi.length === 0) return [];

    const maxFrequency = Math.max(...Fi);

    const allEqual = Fi.every(f => f === Fi[0]);
    if (allEqual) return [];

    const modas: number[] = [];
    for (const key in frequencies) {
        if (frequencies[key] === maxFrequency) {
            modas.push(Number(key));
        }
    } return modas;
}

export function calcModaDadosBrutosUnique(data: number[]): number {
    if (!data || data.length === 0) return 0;

    const frequencies: { [key: number]: number } = {};
    data.forEach(value => {
        const key = Math.round(value * 100) / 100;
        frequencies[key] = (frequencies[key] || 0) + 1;
    });

    const Fi = Object.values(frequencies);
    if (Fi.length === 0) return 0;

    const maxFrequency = Math.max(...Fi);
    const allEqual = Fi.every(f => f === maxFrequency);
    if (maxFrequency <= 1 || allEqual) {
        return 0;
    }

    let moda: number = 0;

    for (const key in frequencies) {
        if (frequencies[key] === maxFrequency) {
            moda = Number(key);
            break;
        }
    }

    return moda;
}

export function calcModa(Xi: number[], Fi: number[]): number[] | null {
    let modas: number[] = [];
    let maxFrequency = Math.max(...Fi);

    Fi.forEach((frequency, i) => {
        if (frequency > 1 && frequency === maxFrequency) modas.push(Xi[i]);
    });

    return modas;
}

export function calcModaUnique(Xi: number[], Fi: number[]): number {
    const maxFrequency = Math.max(...Fi);

    const maxFreqIndex = Fi.findIndex((value) => value === maxFrequency);

    if (maxFreqIndex === -1) {
        return 0;
    }

    const allEqual = Fi.every(f => f === maxFrequency);
    if (Fi.length > 1 && allEqual) {
        return 0; 
    }

    return Xi[maxFreqIndex];
}

export function getMeanType(modas: number[]): string {
    if (!modas || modas.length === 0) return "Amodal";
    const names = [
        "Unimodal", "Bimodal", "Trimodal", "Tetramodal",
        "Pentamodal", "Hexamodal", "Heptamodal", "Octamodal",
        "Enneamodal", "Decamodal"
    ];
    return modas.length <= 10 ? names[modas.length - 1] : "Multimodal";
}

export function calcMean(Xi: number[], Fi: number[]): number {
    if (!Fi || Fi.length === 0 || !Xi || Xi.length === 0) return 0;
    let sumXiFi = 0;
    const sumFi = amostraLength(Fi);
    if (sumFi === 0) return 0;

    for (let i = 0; i < Fi.length; i++) {
        sumXiFi += (Xi[i] ?? 0) * (Fi[i] ?? 0);
    }

    return parseFloat((sumXiFi / sumFi).toFixed(2));
}

export function calcMediana(Xi: number[], Fi: number[]): number {
    const freqAcumulada = calcFreqAcumulada(Fi);
    const posicaoMediana = freqAcumulada[freqAcumulada.length - 1] / 2;

    const i = freqAcumulada.findIndex(freq => posicaoMediana <= freq);
    return i !== -1 ? Xi[i] : (Xi[i] + Xi[i + 1]) / 2;
}

export function calcMedianaDadosBrutos(dados: number[]): number {
    const sortedDados = dados.sort((a, b) => a - b);
    const n = sortedDados.length;

    if (n % 2 === 1) {
        const indiceMediana = Math.floor(n / 2);
        return sortedDados[indiceMediana];
    } else {
        const indice1 = n / 2 - 1;
        const indice2 = n / 2;
        return (sortedDados[indice1] + sortedDados[indice2]) / 2;
    }
}

export function calcVariancia(Xi: number[], Fi: number[]) {
    if (!Fi || Fi.length === 0 || !Xi || Xi.length === 0) return 0;
    const sumFi = amostraLength(Fi);
    if (sumFi <= 1) return 0;

    const media = calcMean(Xi, Fi);
    let sumXi_medXi_Fi = 0;
    for (let i = 0; i < Fi.length; i++) {
        const xi = Xi[i] ?? 0;
        const fi = Fi[i] ?? 0;
        sumXi_medXi_Fi += ((xi - media) ** 2) * fi;
    }

    return parseFloat((sumXi_medXi_Fi / (sumFi - 1)).toFixed(2));
}

export function calcDesvioPadrao(variancia: number): number {
    if (variancia == null || isNaN(variancia) || variancia < 0) return 0;
    return parseFloat(Math.sqrt(variancia).toFixed(2));
}

export function calcCoeficienteVariacao(desvioPadrao: number, media: number): number {
    if (!media || media === 0) return NaN;
    return parseFloat((100 * desvioPadrao / media).toFixed(2));
}

export function calcFreqAcumulada(Fi: number[]) {
    if (!Fi || Fi.length === 0) return [];
    const freqAcumulada: number[] = [];
    let facAnterior = 0;
    Fi.forEach(freq => {
        facAnterior += freq;
        freqAcumulada.push(facAnterior);
    });
    return freqAcumulada;
}

export function amostraLength(Fi: number[]): number {
    if (!Fi || Fi.length === 0) return 0;
    return Fi.reduce((a, b) => a + (b || 0), 0);
}