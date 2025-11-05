import React, { useContext, useEffect, useState } from "react";
import { StatsContext } from "../../context/StatsContext";
import * as CalcFunc from "../../utils/calc/vac/uniform";
import { BsDashSquare, BsListCheck } from "react-icons/bs";
import { Results } from "../../components/Results/Results";
import classes from './Uniform.module.css'
import Div from "../../components/Div";
import { useHandleCheckboxChange, useHandleSelectAllUniform } from "../../utils/selection";
import type { ResultItem } from "../../interfaces/ResultItem";

const UniformPage: React.FC = () => {
    const {
        distributionUniformData,
        setDistributionUniformData,
        probabilityDistributionUniformData,
        setProbabilityDistributionUniformData,
        selectedMeasures,
        results,
        setResults,
    } = useContext(StatsContext);

    const { a, b } = distributionUniformData;

    const [numberValue, setNumberValue] = useState("um")
    const [firstOperator, setFirstOperator] = useState("<")
    const [secondOperator, setSecondOperator] = useState("<")
    const [onlyOperator, setOnlyOperator] = useState(">")

    const [probabilityResult, setProbabilityResult] = useState(0)

    useEffect(() => {
        const newResults: ResultItem[] = [];

        if (a < b && typeof a === 'number' && typeof b === 'number') {
            selectedMeasures.forEach(measure => {
                switch (measure) {
                    case "Média":
                        const media = CalcFunc.calcMediaUniforme(a, b);
                        newResults.push({ label: "Média", value: `${media}` });
                        break;
                    case "Variância":
                        const variancia = CalcFunc.calcVarianciaUniforme(a, b);
                        newResults.push({ label: "Variância", value: `${variancia}` });
                        break;
                    case "Desvio Padrão":
                        const desvioPadrao = Number(Math.sqrt(CalcFunc.calcVarianciaUniforme(a, b))).toFixed(2);
                        newResults.push({
                            label: "Desvio Padrão",
                            value: `${desvioPadrao}`,
                        });
                        break;
                    case "Coeficiente de Variação":
                        const cvMedia = CalcFunc.calcMediaUniforme(a, b);
                        const cvDesvioPadrao = Number((Math.sqrt(CalcFunc.calcVarianciaUniforme(a, b))).toFixed(2));
                        const coeficienteVariacao = CalcFunc.calcCoeficienteVariacaoUniforme(cvDesvioPadrao, cvMedia);
                        newResults.push({
                            label: "Coeficiente de Variação",
                            value: `${coeficienteVariacao}%`,
                        });
                        break;
                }
            });
        }

        setResults(newResults);

        if (numberValue === "um"){
            const valueProbability = CalcFunc.calcProbabilityUniformData(a, b, probabilityDistributionUniformData.a, onlyOperator, numberValue, undefined, undefined)
            setProbabilityResult(valueProbability)
        } else {
            const valueProbability = CalcFunc.calcProbabilityUniformData(a, b, probabilityDistributionUniformData.a, firstOperator, numberValue, secondOperator, probabilityDistributionUniformData.b)
            setProbabilityResult(valueProbability)
        }
    }, [
        a, b, setResults, selectedMeasures,
        onlyOperator, firstOperator, secondOperator,
        probabilityDistributionUniformData.a,
        probabilityDistributionUniformData.b
    ]);

    const handleInputChange = (field: "a" | "b", value: string) => {
        const numValue = parseFloat(value);

        setDistributionUniformData(prevData => ({
            ...prevData,
            [field]: isNaN(numValue) ? 0 : numValue,
        }));
    };

    const handleCheckboxChange = useHandleCheckboxChange()

    const handleSelectAllUniform = useHandleSelectAllUniform()

    return (
        <Div className="section">
            <Div className="flex flex-wrap justify-center align-center gap">
                <Div className={classes.inputCard}>
                    <Div className="flex justify-between">
                        <h2 className={classes.h2}>Distribuição Uniforme</h2>
                        <BsDashSquare size={30} className={classes.icon} />
                    </Div>
                    <Div className={classes.inputUniform}>
                        <Div className="table-header">
                            <Div className={classes.text}>A (Início do Intervalo)</Div>
                            <Div className={classes.text}>B (Fim do Intervalo)</Div>
                        </Div>
                        <Div id="table-body">
                            <Div className={`table-row ${classes.rowInput}`}>
                                <input
                                    type="number"
                                    className={classes.input}
                                    value={distributionUniformData.a === 0 ? "" : distributionUniformData.a}
                                    onChange={e => handleInputChange("a", e.target.value)}
                                />
                                <input
                                    type="number"
                                    className={classes.input}
                                    value={distributionUniformData.b === 0 ? "" : distributionUniformData.b}
                                    onChange={e => handleInputChange("b", e.target.value)}
                                />
                            </Div>
                        </Div>
                    </Div>
                </Div>
                <Div className={classes.outputCard}>
                    <Div className={`flex justify-between ${classes.output}`}>
                        <h2 className={classes.h2}>Saída de Dados</h2>
                        <div className={classes.select} onClick={handleSelectAllUniform}>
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
                            <BsDashSquare size={30} className={classes.icon} />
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
                                    {numberValue !== "um" ? (<>
                                        <Div className={classes.operators}>
                                            <input
                                                type="number"
                                                className={classes.inputProb}
                                                placeholder={`${probabilityDistributionUniformData.a}`}
                                                onChange={(e) => setProbabilityDistributionUniformData(prev => ({
                                                    ...prev,
                                                    a: Number(e.target.value) || 0 
                                                }))}
                                            />

                                            <select onChange={(e) => setFirstOperator(e.target.value)}>
                                                <option value="<">&lt;</option>
                                                <option value="<=">&lt;=</option>
                                            </select>

                                            <h1 className="fixo">x</h1>

                                            <select onChange={(e) => setSecondOperator(e.target.value)}>
                                                <option value="<">&lt;</option>
                                                <option value="<=">&lt;=</option>
                                            </select>

                                            <input
                                                type="number"
                                                className={classes.inputProb}
                                                placeholder="0"
                                                onChange={(e) => setProbabilityDistributionUniformData(prev => {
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

                                                    <select onChange={(e) => setOnlyOperator(e.target.value)}>
                                                        <option value=">">&gt;</option>
                                                        <option value="<">&lt;</option>
                                                        <option value=">=">&gt;=</option>
                                                        <option value="<=">&lt;=</option>
                                                        <option value="=">=</option>
                                                    </select>

                                                    <input
                                                        type="number"
                                                        className={classes.inputProb}
                                                        placeholder={`${probabilityDistributionUniformData.a}`}
                                                        onChange={(e) => setProbabilityDistributionUniformData(prev => ({
                                                            ...prev,
                                                            a: Number(e.target.value) || 0  
                                                        }))}
                                                    />
                                                </Div>
                                            </>
                                        )}
                                        <span className={classes.result}>{probabilityResult ? `${probabilityResult}%` : '0.00%'}</span>
                                </Div>
                            </Div>
                        </Div>
                    </Div>
                </>
            )}

        </Div>
    )
}

export default UniformPage;