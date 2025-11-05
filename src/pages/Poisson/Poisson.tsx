import React, { useContext, useEffect, useState } from "react";
import { StatsContext } from "../../context/StatsContext";
import * as CalcFunc from "../../utils/calc/vad/poisson";
import { BsSpeedometer, BsListCheck } from "react-icons/bs";
import classes from './Poisson.module.css'
import Div from "../../components/Div";
import { Results } from "../../components/Results/Results";
import { useHandleCheckboxChange, useHandleSelectAllPoisson } from "../../utils/selection";

const PoissonPage: React.FC = () => {
    const {
        distributionPoissonData,
        setDistributionPoissonData,
        probabilityDistributionPoissonData,
        setProbabilityDistributionPoissonData,
        selectedMeasures,
        results,
        setResults,
    } = useContext(StatsContext);

    const { mean } = distributionPoissonData;

    const [numberValue, setNumberValue] = useState("um")
    const [firstOperator, setFirstOperator] = useState("<")
    const [secondOperator, setSecondOperator] = useState("<")
    const [onlyOperator, setOnlyOperator] = useState(">")

    const [probabilityPoissonResult, setProbabilityPoissonResult] = useState(0)

    useEffect(() => {
        const newResults: { label: string; value: string | number }[] = [];

        let desvioPadrao: number

        if (mean && typeof mean === 'number') {
            selectedMeasures.forEach(measure => {
                switch (measure) {
                    case "Desvio Padrão":
                        desvioPadrao = CalcFunc.calcDesvioPadraoPoisson(mean)
                        newResults.push({
                            label: "Desvio Padrão",
                            value: `${desvioPadrao}`,
                        });
                        break;
                    case "Coeficiente de Variação":
                        const coeficienteVariacao = CalcFunc.calcCoeficienteVariacaoPoisson(desvioPadrao, mean)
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
            const valueProbability = CalcFunc.calculatePoisonResults(mean, probabilityDistributionPoissonData.a, onlyOperator)
            setProbabilityPoissonResult(valueProbability)
        } else {
            const a = probabilityDistributionPoissonData.a;
            const b = probabilityDistributionPoissonData.b!;

            if (a === undefined || b === undefined || typeof mean !== 'number' || mean <= 0) {
                setProbabilityPoissonResult(0);
                return;
            }

            let k_max: number;
            if (secondOperator === '<') {
                k_max = b - 1;
            } else if (secondOperator === '<=') {
                k_max = b;
            } else {
                k_max = 0;
            }

            let k_min_less_one: number;
            if (firstOperator === '<') {
                k_min_less_one = a; 
            } else if (firstOperator === '<=') {
                k_min_less_one = a - 1;
            } else {
                k_min_less_one = 0;
            }

            k_max = Math.floor(Math.max(0, k_max));
            k_min_less_one = Math.floor(Math.max(0, k_min_less_one));

            if (k_max < k_min_less_one) {
                setProbabilityPoissonResult(0);
                return;
            }

            const probUpper = CalcFunc.calculatePoisonResults(mean, k_max, '<=');

            const probLower = CalcFunc.calculatePoisonResults(mean, k_min_less_one, '<=');

            const valueProbability = probUpper - probLower;

            setProbabilityPoissonResult(valueProbability);
        }
    }, [
        mean, setResults, selectedMeasures,
        onlyOperator, firstOperator, secondOperator,
        probabilityDistributionPoissonData.a,
        probabilityDistributionPoissonData.b, 
        numberValue
    ]);

    const handleInputChange = (field: "mean", value: string) => {
        const numValue = parseFloat(value);

        setDistributionPoissonData(prevData => ({
            ...prevData,
            [field]: isNaN(numValue) ? 0 : numValue,
        }));
    };

    const handleCheckboxChange = useHandleCheckboxChange()

    const handleSelectAllPoisson = useHandleSelectAllPoisson()

    return (
        <Div className="section">
            <Div className="flex flex-wrap justify-center align-center gap">
                <Div className={classes.inputCard}>
                    <Div className="flex justify-between">
                        <h2 className={classes.h2}>Distribuição de Poisson</h2>
                    </Div>
                    <Div className={classes.inputUniform}>
                        <Div className={classes.tableHeader}>
                            <Div className={classes.text}>Valor da Média</Div>
                        </Div>
                        <Div id="table-body">
                            <Div className={`${classes.rowInput}`}>
                                <input
                                    type="number"
                                    className={classes.input}
                                    value={distributionPoissonData.mean === 0 ? "" : distributionPoissonData.mean}
                                    onChange={e => handleInputChange("mean", e.target.value)}
                                />
                            </Div>
                        </Div>
                    </Div>
                </Div>
                <Div className={classes.outputCard}>
                    <Div className={`flex justify-between ${classes.output}`}>
                        <h2 className={classes.h2}>Saída de Dados</h2>
                        <div className={classes.select} onClick={handleSelectAllPoisson}>
                            <BsListCheck size={30} className={classes.icon} />
                            <span className={classes.span}>{selectedMeasures.length > 1 ? 'Desselecionar Tudo' : 'Selecionar Tudo'}</span>
                        </div>
                    </Div>
                    <Div className={classes.options}>
                        {["Desvio Padrão", "Coeficiente de Variação"].map(opt => (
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
                            <BsSpeedometer size={30} className={classes.icon} />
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
                                                    placeholder={`${probabilityDistributionPoissonData.a}`}
                                                    onChange={(e) => setProbabilityDistributionPoissonData(prev => ({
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
                                                    onChange={(e) => setProbabilityDistributionPoissonData(prev => {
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
                                                        placeholder={`${probabilityDistributionPoissonData.a}`}
                                                        onChange={(e) => setProbabilityDistributionPoissonData(prev => ({
                                                            ...prev,
                                                            a: Number(e.target.value) || 0
                                                        }))}
                                                    />
                                                </Div>
                                            </>)}
                                    <span className={classes.result}>{probabilityPoissonResult ? `${probabilityPoissonResult.toFixed(2)}%` : '0.00%'}</span>
                                </Div>
                            </Div>
                        </Div>
                    </Div>
                </>
            )}
        </Div>
    )
}

export default PoissonPage;