import React, { useContext, useEffect, useRef } from "react";
import { StatsContext } from "../../context/StatsContext";
import * as CalcFunc from "../../utils/calc/discrete";
import classes from "./Table.module.css";
import { BsPlusCircleFill, BsTable, BsListCheck, BsTrash } from "react-icons/bs";
import { FrequencyChart } from "../../components/Charts/FrequencyChart";
import { CumulativeFrequencyChart } from "../../components/Charts/CumulativeFrequencyChart";
import { Results } from "../../components/Results/Results";
import { filterTableData } from "../../utils/data";
import { useHandleCheckboxChange, useHandleSelectAll } from "../../utils/selection";
import Div from "../../components/Div";
import type { ResultItem } from "../../interfaces/ResultItem";

const TablePage: React.FC = () => {
    const {
        tableData,
        setTableData,
        unitMeasure,
        setUnitMeasure,
        results,
        setResults,
        selectedMeasures,
    } = useContext(StatsContext);

    useEffect(() => {
        const filteredTableData = filterTableData(tableData)
        const Xi = filteredTableData.map(row => row.xi);
        const Fi = filteredTableData.map(row => row.fi);

        const Fa: number[] = [];
        let cumulativeFrequency = 0;
        Fi.forEach(f => {
            cumulativeFrequency += f;
            Fa.push(cumulativeFrequency);
        });

        if (Xi.length === 0) {
            setResults([]);
            return;
        }

        const newResults: ResultItem[] = [];

        selectedMeasures.forEach(measure => {
            switch (measure) {
                case "Moda":
                    const modas = CalcFunc.calcModa(Xi, Fi) as number[];
                    newResults.push({
                        label: "Moda",
                        value: `${CalcFunc.getMeanType(modas)}: (${modas.join(", ")}) ${unitMeasure}`,
                    });
                    break;
                case "Média":
                    newResults.push({ label: "Média", value: `${CalcFunc.calcMean(Xi, Fi)} ${unitMeasure}` });
                    break;
                case "Mediana":
                    newResults.push({ label: "Mediana", value: `${CalcFunc.calcMediana(Xi, Fi)} ${unitMeasure}` });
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
    }, [tableData, selectedMeasures, unitMeasure, setResults]);

    const xiRefs = useRef<(HTMLInputElement | null)[]>([]);
    const fiRefs = useRef<(HTMLInputElement | null)[]>([]);

    useEffect(() => {
        const lastRowIndex = tableData.length - 1;
        if (xiRefs.current[lastRowIndex]) {
            xiRefs.current[lastRowIndex]?.focus();
        }
    }, [tableData.length]);

    const handleTableChange = (index: number, field: "xi" | "fi", value: string) => {
        const updated = [...tableData];
        updated[index][field] = Number(value);
        setTableData(updated);
    };

    const handleRemoveRow = (index: number) => {
        const updated = tableData.filter((_, i) => i !== index);
        setTableData(updated);
    };

    const handleAddRow = () => {
        setTableData([...tableData, { xi: 0, fi: 0 }]);
    };

    const handleEnterKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleAddRow();
        }
    };

    const handleCheckboxChange = useHandleCheckboxChange()

    const handleSelectAll = useHandleSelectAll()

    const processDataForCharts = () => {
        const filteredTableData = filterTableData(tableData);

        filteredTableData.sort((a, b) => a.xi - b.xi);

        const Xi = filteredTableData.map(row => row.xi);
        const Fi = filteredTableData.map(row => row.fi);

        const Fa: number[] = [];
        let cumulativeFrequency = 0;
        Fi.forEach(f => {
            cumulativeFrequency += f;
            Fa.push(cumulativeFrequency);
        });

        return { Xi, Fi, Fa };
    };

    const { Xi, Fi, Fa } = processDataForCharts();

    return (
        <Div className="section">
            <Div className="flex flex-wrap justify-center gap">
                <Div className={classes.inputCard}>
                    <Div className="flex justify-between">
                        <h2 className={classes.h2}>Entrada de Dados</h2>
                        <BsTable size={30} className={classes.icon} />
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
                    <Div id="data-table">
                        <Div className="table-header">
                            <Div className={classes.text}>Xi (Valor)</Div>
                            <Div className={classes.text}>Fi (Freq.)</Div>
                            <Div className={classes.text}>Ação</Div>
                        </Div>
                        <Div id="table-body">
                            {tableData.map((row, idx) => (
                                <Div key={idx} className={`table-row ${classes.row}`}>
                                    <input
                                        type="number"
                                        className={classes.input}
                                        placeholder={`${row.xi}`}
                                        value={row.xi === 0 ? "" : row.xi}
                                        onChange={e => handleTableChange(idx, "xi", e.target.value)}
                                        ref={el => { xiRefs.current[idx] = el }}
                                    />
                                    <input
                                        type="number"
                                        className={classes.input}
                                        placeholder={`${row.fi}`}
                                        value={row.fi === 0 ? "" : row.fi}
                                        onChange={e => handleTableChange(idx, "fi", e.target.value)}
                                        ref={el => { fiRefs.current[idx] = el }}
                                        onKeyDown={handleEnterKey}
                                    />
                                    <Div className={classes.remove}>
                                        <button
                                            onClick={() => handleRemoveRow(idx)}
                                            className={classes.removeButton}
                                        >
                                            <BsTrash size={22} />
                                        </button>
                                    </Div>
                                </Div>
                            ))}
                        </Div>
                        <div className={classes.addRow} onClick={handleAddRow}>
                            <BsPlusCircleFill size={26} />
                            Adicionar Linha
                        </div>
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

export default TablePage;