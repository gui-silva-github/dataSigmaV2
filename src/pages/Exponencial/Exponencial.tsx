import React, { useContext, useEffect, useState } from "react";
import { StatsContext } from "../../context/StatsContext";
import * as CalcFunc from "../../utils/calc/vac/exponencial";
import { BsHourglassSplit } from "react-icons/bs";
import classes from './Exponencial.module.css'
import Div from "../../components/Div";

const ExponencialPage: React.FC = () => {
    const {
        distributionExponencialData,
        setDistributionExponencialData,
        probabilityDistributionExponencialData,
        setProbabilityDistributionExponencialData,
    } = useContext(StatsContext);

    const { a } = distributionExponencialData;

    const [numberValue, setNumberValue] = useState("um")
    const [firstOperator, setFirstOperator] = useState("<")
    const [secondOperator, setSecondOperator] = useState("<")
    const [onlyOperator, setOnlyOperator] = useState(">")

    const [probabilityExponencialResult, setProbabilityExponencialResult] = useState(0)

    useEffect(() => {
        if (numberValue === "um") {
            const valueProbability = CalcFunc.calcProbabilityExponencialData(a, probabilityDistributionExponencialData.a, onlyOperator)
            setProbabilityExponencialResult(valueProbability)
        } else {
            const firstValueProbability = CalcFunc.calcProbabilityExponencialData(a, probabilityDistributionExponencialData.a, firstOperator)
            const secondValueProbability = CalcFunc.calcProbabilityExponencialData(a, probabilityDistributionExponencialData.b!, secondOperator)
            const valueProbability = secondValueProbability - firstValueProbability
            setProbabilityExponencialResult(valueProbability)
        }
    }, [
        a,
        onlyOperator, firstOperator, secondOperator,
        probabilityDistributionExponencialData.a,
        probabilityDistributionExponencialData.b
    ]);

    const handleInputChange = (field: "a", value: string) => {
        const numValue = parseFloat(value);

        setDistributionExponencialData(prevData => ({
            ...prevData,
            [field]: isNaN(numValue) ? 0 : numValue,
        }));
    };

    return (
        <Div className="section">
            <Div className="flex flex-wrap justify-center align-center gap">
                <Div className={classes.inputCard}>
                    <Div className="flex justify-between">
                        <h2 className={classes.h2}>Distribuição Exponencial</h2>
                    </Div>
                    <Div className={classes.inputUniform}>
                        <Div className={classes.tableHeader}>
                            <Div className={classes.text}>σ (Desvio Padrão)</Div>
                        </Div>
                        <Div id="table-body">
                            <Div className={`${classes.rowInput}`}>
                                <input
                                    type="number"
                                    className={classes.input}
                                    placeholder="Valor de σ"
                                    value={distributionExponencialData.a === 0 ? "" : distributionExponencialData.a}
                                    onChange={e => handleInputChange("a", e.target.value)}
                                />
                            </Div>
                        </Div>
                    </Div>
                </Div>
            </Div>
            <Div className={classes.probabilityCard}>
                <Div className="flex justify-between align-center">
                    <h2 className={classes.h2}>Probabilidade</h2>
                    <BsHourglassSplit size={30} className={classes.icon} />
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
                                            placeholder={`${probabilityDistributionExponencialData.a}`}
                                            onChange={(e) => setProbabilityDistributionExponencialData(prev => ({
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
                                            onChange={(e) => setProbabilityDistributionExponencialData(prev => {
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
                                                placeholder={`${probabilityDistributionExponencialData.a}`}
                                                onChange={(e) => setProbabilityDistributionExponencialData(prev => ({
                                                    ...prev,
                                                    a: Number(e.target.value) || 0
                                                }))}
                                            />
                                        </Div>
                                    </>)}
                            <span className={classes.result}>{probabilityExponencialResult ? `${probabilityExponencialResult}%` : '0.00%'}</span>
                        </Div>
                    </Div>
                </Div>
            </Div>
        </Div>
    )
}

export default ExponencialPage;