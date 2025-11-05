import { useContext, useEffect, } from "react";
import { StatsContext } from "../../context/StatsContext";
import { useState } from "react";
import * as CalcFunc from "../../utils/calc/vad/binomial"
import Div from "../../components/Div";
import classes from "./Binomial.module.css"
import { BsToggles, BsListCheck } from "react-icons/bs";
import { Results } from "../../components/Results/Results";
import type { ResultItem } from "../../interfaces/ResultItem";
import { useHandleCheckboxChange, useHandleSelectAllBinomial } from "../../utils/selection";

const BinomialPage: React.FC = () => {
    const {
        distributionBinomialData,
        setDistributionBinomialData,
        probabilityDistributionBinomialData,
        setProbabilityDistributionBinomialData,
        selectedMeasures,
        results, setResults,
    } = useContext(StatsContext);

    const { space, successProbability } = distributionBinomialData;

    const [numberValue, setNumberValue] = useState("um")
    const [firstOperator, setFirstOperator] = useState<"=" | "<" | ">" | "<=" | ">=">("<")
    const [secondOperator, setSecondOperator] = useState<"=" | "<" | ">" | "<=" | ">=">("<")
    const [onlyOperator, setOnlyOperator] = useState<"=" | "<" | ">" | "<=" | ">=">(">")

    const [probabilityBinomialResult, setProbabilityBinomialResult] = useState(0)

    useEffect(() => {
        const newResults: ResultItem[] = [];

        const unsuccessProbability = 1 - (successProbability / 100)

        if (space && successProbability && typeof space === 'number' && typeof successProbability === 'number') {
            selectedMeasures.forEach(measure => {
                switch (measure) {
                    case "Média":
                        const media = CalcFunc.calcMediaBinomial(space, successProbability);
                        newResults.push({ label: "Média", value: `${media}` });
                        break;
                    case "Variância":
                        const variancia = CalcFunc.calcVarianciaBinomial(space, successProbability, unsuccessProbability);
                        newResults.push({ label: "Variância", value: `${variancia}` });
                        break;
                    case "Desvio Padrão":
                        const desvioPadrao = Number(Math.sqrt(CalcFunc.calcVarianciaBinomial(space, successProbability, unsuccessProbability))).toFixed(2);
                        newResults.push({
                            label: "Desvio Padrão",
                            value: `${desvioPadrao}`,
                        });
                        break;
                    case "Coeficiente de Variação":
                        const cvMedia = CalcFunc.calcMediaBinomial(space, successProbability);
                        const cvDesvioPadrao = Number((Math.sqrt(CalcFunc.calcVarianciaBinomial(space, successProbability, unsuccessProbability))).toFixed(2));
                        const coeficienteVariacao = CalcFunc.calcCoeficienteVariacaoBinomial(cvDesvioPadrao, cvMedia);
                        newResults.push({
                            label: "Coeficiente de Variação",
                            value: `${coeficienteVariacao}%`,
                        });
                        break;
                }
            });
        }

        setResults(newResults);

        if (numberValue === "um") {
            const valueProbability = CalcFunc.calculateVADResults(space, successProbability / 100, probabilityDistributionBinomialData.a, onlyOperator)
            setProbabilityBinomialResult(valueProbability.probability)
        } else {
            const successProb = successProbability / 100;
            const valA = probabilityDistributionBinomialData.a;
            const valB = probabilityDistributionBinomialData.b!; 

            const probUpper = CalcFunc.calculateBinomialResults(
                space,
                successProb,
                valB,
                secondOperator
            );

            let valAExcluded: number;
            let operatorAExcluded: "=" | "<" | ">" | "<=" | ">=";

            if (firstOperator === '<=') {
                valAExcluded = valA - 1;
                operatorAExcluded = '<=';
            } else { 
                valAExcluded = valA;
                operatorAExcluded = '<=';
            }

            const probLowerExcluded = CalcFunc.calculateBinomialResults(
                space,
                successProb,
                valAExcluded,
                operatorAExcluded 
            );

            const valueProbability = probUpper - probLowerExcluded;

            setProbabilityBinomialResult(valueProbability);
        }
    }, [
        space, successProbability, setResults, selectedMeasures,
        onlyOperator, firstOperator, secondOperator,
        probabilityDistributionBinomialData.a,
        probabilityDistributionBinomialData.b,
        numberValue,
    ]);

    const handleInputChange = (field: "space" | "successProbability", value: string) => {
        const numValue = parseFloat(value);

        setDistributionBinomialData(prevData => ({
            ...prevData,
            [field]: isNaN(numValue) ? 0 : numValue,
        }));
    };

    const handleCheckboxChange = useHandleCheckboxChange()

    const handleSelectAllBinomial = useHandleSelectAllBinomial()

    return (
        <Div className="section">
            <Div className="flex flex-wrap justify-center align-center gap">
                <Div className={classes.inputCard}>
                    <Div className="flex justify-between">
                        <h2 className={classes.h2}>Distribuição Binomial</h2>
                    </Div>
                    <Div className={classes.inputUniform}>
                        <Div id="table-body">
                            <Div className={`${classes.rowInput}`}>
                                <Div className={classes.tsInputContainer}>
                                    <label className={classes.tsInputLabel}>Tamanho do Espaço Amostral</label>
                                    <input
                                        type="number"
                                        className={classes.input}
                                        value={distributionBinomialData.space === 0 ? "" : distributionBinomialData.space}
                                        onChange={e => handleInputChange("space", e.target.value)}
                                    />
                                </Div>

                                <Div className={classes.tsInputContainer}>
                                    <label className={classes.tsInputLabel}>Probabilidade de Sucesso (%)</label>
                                    <input
                                        type="number"
                                        className={classes.input}
                                        value={distributionBinomialData.successProbability === 0 ? "" : distributionBinomialData.successProbability}
                                        onChange={e => handleInputChange("successProbability", e.target.value)}
                                    />
                                </Div>
                            </Div>
                        </Div>
                    </Div>
                </Div>
                <Div className={classes.outputCard}>
                    <Div className={`flex justify-between ${classes.output}`}>
                        <h2 className={classes.h2}>Saída de Dados</h2>
                        <div className={classes.select} onClick={handleSelectAllBinomial}>
                            <BsListCheck size={30} className={classes.icon} />
                            <span className={classes.span}>{selectedMeasures.length > 1 ? 'Desselecionar Tudo' : 'Selecionar Tudo'}</span>
                        </div>
                    </Div>
                    <Div className={classes.options}>
                        {["Média", "Variância", "Desvio Padrão", "Coeficiente de Variação"].map(opt => (
                            <label key={opt} className={`checkbox-option ${classes.optionMargin}`}>
                                <input
                                    type="checkbox"
                                    checked={selectedMeasures.includes(opt)}
                                    onChange={() => handleCheckboxChange(opt)}
                                />
                                <span className={classes.alignOption}>{opt}</span>
                            </label>
                        ))}
                    </Div>
                </Div>
            </Div>
            {results && results.length > 0 && (
                <>
                    <Div className={classes.resultCard}>
                        <h2 className={classes.h2}>Resultados do Cálculo</h2>
                        <Div>
                            <Div className={classes.results}>
                                <Results />
                            </Div>
                        </Div>
                    </Div>
                    <Div className={classes.probabilityCard}>
                        <Div className="flex justify-between align-center">
                            <h2 className={classes.h2}>Probabilidade</h2>
                            <BsToggles size={30} className={classes.icon} />
                        </Div>
                        <Div className={classes.inputUniform}>
                            <Div className='table-header'>
                                <Div className={`${classes.probabilityInput}`}>
                                    <label>
                                        <input onClick={() => setNumberValue("um")} type="radio" name="opcao" value="um" defaultChecked /> <h1>1</h1>
                                    </label>
                                    <label>
                                        <input onClick={() => setNumberValue("dois")} type="radio" name="opcao" value="dois" /> <h1>2</h1>
                                    </label>
                                    {numberValue !== "um" ? (
                                        <>
                                            <Div className={classes.operators}>
                                                <input
                                                    type="number"
                                                    className={classes.inputProb}
                                                    placeholder={`${probabilityDistributionBinomialData.a}`}
                                                    onChange={(e) => setProbabilityDistributionBinomialData(prev => ({
                                                        ...prev,
                                                        a: Number(e.target.value) || 0
                                                    }))}
                                                />

                                                <select onChange={(e) => setFirstOperator(e.target.value as "=" | "<" | ">" | "<=" | ">=")}>
                                                    <option value="<">&lt;</option>
                                                    <option value="<=">&lt;=</option>
                                                </select>

                                                <h1 className="fixo">x</h1>

                                                <select onChange={(e) => setSecondOperator(e.target.value as "=" | "<" | ">" | "<=" | ">=")}>
                                                    <option value="<">&lt;</option>
                                                    <option value="<=">&lt;=</option>
                                                </select>

                                                <input
                                                    type="number"
                                                    className={classes.inputProb}
                                                    placeholder="0"
                                                    onChange={(e) => setProbabilityDistributionBinomialData(prev => {
                                                        const value = Number(e.target.value);
                                                        return {
                                                            ...prev,
                                                            b: isNaN(value) ? undefined : value
                                                        };
                                                    })}
                                                />
                                            </Div>
                                        </>)
                                        : (
                                            <>
                                                <Div className={classes.operators}>
                                                    <h1 className="fixo">x</h1>

                                                    <select onChange={(e) => setOnlyOperator(e.target.value as "=" | "<" | ">" | "<=" | ">=")}>
                                                        <option value=">">&gt;</option>
                                                        <option value="<">&lt;</option>
                                                        <option value=">=">&gt;=</option>
                                                        <option value="<=">&lt;=</option>
                                                        <option value="=">=</option>
                                                    </select>

                                                    <input
                                                        type="number"
                                                        className={classes.inputProb}
                                                        placeholder={`${probabilityDistributionBinomialData.a}`}
                                                        onChange={(e) => setProbabilityDistributionBinomialData(prev => ({
                                                            ...prev,
                                                            a: Number(e.target.value) || 0
                                                        }))}
                                                    />
                                                </Div>
                                            </>)}
                                    <span className={classes.result}>{probabilityBinomialResult ? `${probabilityBinomialResult.toFixed(2)}%` : '0'}</span>
                                </Div>
                            </Div>
                        </Div>
                    </Div>
                </>
            )}
        </Div>
    )
}

export default BinomialPage