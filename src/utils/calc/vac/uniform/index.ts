export function calcMediaUniforme(a: number, b: number): number {
  const media = (a + b) / 2

  return Number(media.toFixed(2))
}

export function calcVarianciaUniforme(a: number, b: number): number {
  const variancia = ((b - a) ** 2) / 12

  return Number(variancia.toFixed(2))
}

export function calcCoeficienteVariacaoUniforme(desvioPadrao: number, media: number): number {
  const coeficiente = (100 * desvioPadrao) / media

  return Number(coeficiente.toFixed(2))
}

export function calcProbabilityUniformData(a: number, b: number, c: number, firstOperator: string, numberValue: string, secondOperator?: string, d?: number): number {
  switch (numberValue) {
    case 'um':
      if (firstOperator === '=') {
        return 0
      } else if (
        (firstOperator === '>' || firstOperator === '>=')
      ) {
        const firstMinus = b - c
        const secondMinus = b - a
        const firstValue = 100 * firstMinus
        const secondValue = firstValue / secondMinus
        return Number(secondValue.toFixed(2))
      } else if (
        (firstOperator === '<' || firstOperator === '<=')
      ) {
        const firstMinus = c - a
        const secondMinus = b - a
        const firstValue = 100 * firstMinus
        const secondValue = firstValue / secondMinus
        return Number(secondValue.toFixed(2))
      }
      return 0;
    case 'dois':
      if (
        (firstOperator === '<=' && secondOperator === '<=') ||
        (firstOperator === '<' && secondOperator === '<') ||
        (firstOperator === '<=' && secondOperator === '<') ||
        (firstOperator === '<' && secondOperator === '<=')
      ) {
        const firstMinus = d! - c
        const secondMinus = b - a
        const firstValue = 100 * firstMinus
        const secondValue = firstValue / secondMinus
        return Number(secondValue.toFixed(2))
      }
      return 0;
    default:
      return 0
  }
}