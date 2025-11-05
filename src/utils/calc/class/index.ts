export function calcPontoMedio(Li: number[], Ls: number[]): number[] {
    const pmi: number[] = [];
    if (!Li || !Ls) return pmi;
    const length = Math.min(Li.length, Ls.length);
    for (let i = 0; i < length; i++) pmi.push(parseFloat(((Li[i] + Ls[i]) / 2).toFixed(2)));
    return pmi;
  }
  
  export function calcAmplitudeClasse(Li: number[], Ls: number[]): number[] {
    const amplitudes: number[] = [];
    if (!Li || !Ls) return amplitudes;
    const length = Math.min(Li.length, Ls.length);
    for (let i = 0; i < length; i++) amplitudes.push(parseFloat((Ls[i] - Li[i]).toFixed(2)));
    return amplitudes;
  }
  
  export function calcModaCzuber(Li: number[], Fi: number[], amplitudes: number[]): number[] | null {
    if (!Fi || Fi.length === 0 || !Li || Li.length === 0) {
      return null;
    }
  
    const maxFreq = Math.max(...Fi);
  
    const indicesModa: number[] = [];
    Fi.forEach((f, index) => {
      if (f === maxFreq) {
        indicesModa.push(index);
      }
    });
  
    if (indicesModa.length === 0) {
      return null;
    }
  
    const modas: number[] = [];
    indicesModa.forEach(indiceModa => {
      const L = Li[indiceModa];
      const h = amplitudes[indiceModa];
      const fMo = Fi[indiceModa];
      const fAnt = indiceModa > 0 ? Fi[indiceModa - 1] : 0;
      const fPost = indiceModa < Fi.length - 1 ? Fi[indiceModa + 1] : 0;
  
      const d1 = fMo - fAnt;
      const d2 = fMo - fPost;
  
      if ((d1 + d2) !== 0) {
        const Mo = L + (d1 / (d1 + d2)) * h;
        modas.push(parseFloat(Mo.toFixed(2)));
      }
    });
  
    if (modas.length === 0) {
      return null;
    }
  
    return modas;
  }
  
  export function calcMedianaClasses(Li: number[], Ls: number[], Fi: number[]): number | null {
    if (!Li || !Ls || !Fi || Li.length === 0 || Ls.length === 0 || Fi.length === 0) {
      return null;
    }
  
    const N = Fi.reduce((sum, current) => sum + (current || 0), 0);
    if (N === 0) return null;
  
    const freqAcumulada = Fi.reduce((acc, current, i) => {
      if (i === 0) return [current || 0];
      return [...acc, acc[i - 1] + (current || 0)];
    }, [] as number[]);
  
    const posicaoMediana = N / 2;
    const i = freqAcumulada.findIndex(fa => fa >= posicaoMediana);
    if (i === -1) return null;
  
    const Fant = i > 0 ? freqAcumulada[i - 1] : 0;
    const Linf = Li[i];
    const fmed = Fi[i] || 0;
    const h = Ls[i] - Li[i];
  
    if (fmed === 0) return null;
  
    const medianaValue = parseFloat((Linf + ((posicaoMediana - Fant) / fmed) * h).toFixed(2));
    return medianaValue;
  }