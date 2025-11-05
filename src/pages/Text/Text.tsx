import React, { useContext, useEffect } from "react";
import { StatsContext } from "../../context/StatsContext";
import * as CalcFunc from "../../utils/calc/discrete";
import classes from "./Text.module.css"
import { BsTextareaT, BsListCheck } from "react-icons/bs";
import { FrequencyChart } from "../../components/Charts/FrequencyChart";
import { CumulativeFrequencyChart } from "../../components/Charts/CumulativeFrequencyChart";
import { Results } from "../../components/Results/Results";
import { processRawData } from "../../utils/data";
import type { ResultItem } from "../../interfaces/ResultItem";
import { useHandleCheckboxChange, useHandleSelectAll } from "../../utils/selection";
import Div from "../../components/Div";

const TextPage: React.FC = () => {
    const {
        textData,
        setTextData,
        unitMeasure,
        setUnitMeasure,
        results,
        setResults,
        selectedMeasures,
    } = useContext(StatsContext)

    useEffect(() => {
        const sanitizedText = textData.replace(/[\s\n,;]+/g, ",");
        const values = sanitizedText.split(",").map(Number).filter(n => !isNaN(n));

        const { Xi, Fi } = processRawData(textData)

        const newResults: ResultItem[] = [];

        selectedMeasures.forEach(measure => {
            switch (measure) {
                case "Moda":
                    const modas = CalcFunc.calcModaDadosBrutos(values) as number[];
                    newResults.push({
                        label: "Moda",
                        value: `${CalcFunc.getMeanType(modas)}: (${modas.join(", ")}) ${unitMeasure}`,
                    });
                    break;
                case "Média":
                    newResults.push({ label: "Média", value: `${CalcFunc.calcMean(Xi, Fi)} ${unitMeasure}` });
                    break;
                case "Mediana":
                    newResults.push({ label: "Mediana", value: `${CalcFunc.calcMedianaDadosBrutos(values)} ${unitMeasure}` });
                    break;
                case "Variância":
                    newResults.push({ label: "Variância", value: `(${CalcFunc.calcVariancia(Xi, Fi)}${unitMeasure ? ' ' + unitMeasure : ''})${unitMeasure ? '²' : ''}` });
                    break;
                case "Desvio Padrão":
                    newResults.push({
                        label: "Desvio Padrão",
                        value: `${CalcFunc.calcDesvioPadrao(CalcFunc.calcVariancia(Xi, Fi))} ${unitMeasure}`,
                    });
                    break;
                case "Coeficiente de Variação":
                    newResults.push({
                        label: "Coeficiente de Variação",
                        value: `${CalcFunc.calcCoeficienteVariacao(
                            CalcFunc.calcDesvioPadrao(CalcFunc.calcVariancia(Xi, Fi)),
                            CalcFunc.calcMean(Xi, Fi)
                        )}%`,
                    });
                    break;
            }
        });

        setResults(newResults);
    }, [textData, selectedMeasures, unitMeasure, setResults]);

    const handleCheckboxChange = useHandleCheckboxChange()

    const handleSelectAll = useHandleSelectAll()

    const processDataForChart = () => {
        const sanitizedText = textData.replace(/[\s\n,;]+/g, ",");
        const values = sanitizedText.split(",").map(Number).filter(n => !isNaN(n));

        if (values.length === 0) {
            return { Xi: [], Fi: [], Fa: [] };
        }

        const frequencies: { [key: number]: number } = {};
        values.forEach(value => {
            frequencies[value] = (frequencies[value] || 0) + 1;
        });

        const sortedXi = Object.keys(frequencies).map(Number).sort((a, b) => a - b);

        const Fi = sortedXi.map(key => frequencies[key]);

        const Fa: number[] = [];
        let cumulativeFrequency = 0;
        Fi.forEach(f => {
            cumulativeFrequency += f;
            Fa.push(cumulativeFrequency);
        });

        return { Xi: sortedXi, Fi, Fa };
    };

    const { Xi, Fi, Fa } = processDataForChart();

    return (
        <Div className="section">
            <Div className="flex flex-wrap justify-center gap">
                <Div className={classes.textCard}>
                    <Div className="flex justify-between">
                        <h2 className={classes.h2}>Entrada de Dados</h2>
                        <BsTextareaT size={30} className={classes.icon} />
                    </Div>
                    <Div className={classes.unit}>
                        <span>Unidade:</span>
                        <input
                            type="text"
                            className={classes.input}
                            placeholder="Ex: cm, kg..."
                            value={unitMeasure}
                            onChange={e => setUnitMeasure(e.target.value)}
                        />
                    </Div>

                    <Div id="data-textarea">
                        <textarea
                            id="text-input"
                            className={classes.textarea}
                            placeholder="Insira seus dados aqui separados por vírgulas, espaços ou novas linhas. Ex: 12, 15, -14, 10, -18, 20"
                            value={textData}
                            onChange={e => setTextData(e.target.value)}
                        ></textarea>
                    </Div>
                </Div>

                <Div className={classes.outputCard}>
                    <Div className={`flex justify-between ${classes.output}`}>
                        <h2 className={classes.h2}>Saída de Dados</h2>
                        <div className={classes.select} onClick={handleSelectAll}>
                            <BsListCheck size={30} className={classes.icon} />
                            <span className={classes.span}>{selectedMeasures.length > 1 ? 'Desselecionar Tudo' : 'Selecionar Tudo'}</span>
                        </div>
                    </Div>
                    <Div className={classes.options}>
                        {["Moda", "Média", "Mediana", "Variância", "Desvio Padrão", "Coeficiente de Variação"].map(opt => (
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
                <Div className={classes.resultCard}>
                    <h2 className={classes.h2}>Resultados do Cálculo</h2>
                    <Div>
                        <Div className={classes.results}>
                            <Results />
                        </Div>
                        <Div className={classes.chartCenter}>
                            <Div className={classes.chart}>
                                <FrequencyChart Xi={Xi} Fi={Fi} />
                            </Div>
                            <Div className={classes.chart}>
                                <CumulativeFrequencyChart Xi={Xi} Fa={Fa} />
                            </Div>
                        </Div>
                    </Div>
                </Div>
            )}
        </Div>
    );
};

export default TextPage;