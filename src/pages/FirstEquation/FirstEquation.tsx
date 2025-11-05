import React, { useContext, useEffect, useRef } from "react";
import { StatsContext } from "../../context/StatsContext";
import * as CalcFunc from "../../utils/calc/equations/first";
import classes from "./FirstEquation.module.css";
import { BsPlusCircleFill, BsCalculator, BsTrash } from "react-icons/bs";
import Div from "../../components/Div";

const FirstEquationPage: React.FC = () => {
    const {
        firstEquationData,
        setFirstEquationData,
        setModelFirstEquationData,
        setRValue,
        estimatedY,
        setEstimatedY,
    } = useContext(StatsContext);

    useEffect(() => {
        const filteredEquationData = firstEquationData
        const X = filteredEquationData.map(row => row.x);
        const Y = filteredEquationData.map(row => row.y);

        const { a, b } = CalcFunc.calcularRegressaoLinear(X, Y);

        setModelFirstEquationData({ a, b });

        const r2 = CalcFunc.calcularCoeficienteDeterminacao(X, Y);

        setRValue(r2)

        if (!Number.isNaN(a) && !Number.isNaN(b) && X.length > 0 && Y.length > 0) {
            const linear = a.toFixed(2);
            const angular = b.toFixed(2);

            const linearAndAngular = `${linear}${b < 0 ? angular : '+' + angular}`
            const domain = `${X[0]},${X.at(-1)}`
            const rValueString = Number(r2 * 100).toFixed(2)

            const resultString = `ŷ=${linearAndAngular}x; D=[${domain}]; r²=${rValueString}%`;
            setEstimatedY(resultString)
        } else {
            setEstimatedY("")
        }
    }, [firstEquationData, setFirstEquationData]);

    const xRefs = useRef<(HTMLInputElement | null)[]>([]);
    const yRefs = useRef<(HTMLInputElement | null)[]>([]);

    useEffect(() => {
        const lastRowIndex = firstEquationData.length - 1;
        if (xRefs.current[lastRowIndex]) {
            xRefs.current[lastRowIndex]?.focus();
        }
    }, [firstEquationData.length]);

    const handleTableChange = (index: number, field: "x" | "y", value: string) => {
        const updated = [...firstEquationData];
        const numericValue = value === "" ? 0 : Number(value);

        updated[index][field] = numericValue;
        setFirstEquationData(updated);
    };

    const handleRemoveRow = (index: number) => {
        const updated = firstEquationData.filter((_, i) => i !== index);
        setFirstEquationData(updated);
    };

    const handleAddRow = () => {
        setFirstEquationData([...firstEquationData, { x: 0, y: 0 }]);
    };

    const handleEnterKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleAddRow();
        }
    };

    return (
        <Div className="section">
            <Div className="flex flex-wrap justify-center gap">
                <Div className={classes.inputCard}>
                    <Div className="flex justify-between">
                        <h2 className={classes.h2}>Entrada de Dados</h2>
                        <BsCalculator size={30} className={classes.icon} />
                    </Div>
                    <Div id="data-table">
                        <Div className={`table-header ${classes.textCustom}`}>
                            <Div className={classes.text}>X (Domínio)</Div>
                            <Div className={classes.text}>Y (Imagem)</Div>
                            <Div className={classes.text}>Ação</Div>
                        </Div>
                        <Div id="table-body">
                            {firstEquationData.map((row, idx) => (
                                <Div key={idx} className={`table-row ${classes.row}`}>
                                    <input
                                        type="number"
                                        className={classes.input}
                                        placeholder={`${row.x}`}
                                        value={row.x === 0 ? "" : row.x}
                                        onChange={e => handleTableChange(idx, "x", e.target.value)}
                                        ref={el => { xRefs.current[idx] = el }}
                                    />
                                    <input
                                        type="number"
                                        className={classes.input}
                                        placeholder={`${row.y}`}
                                        value={row.y === 0 ? "" : row.y}
                                        onChange={e => handleTableChange(idx, "y", e.target.value)}
                                        ref={el => { yRefs.current[idx] = el }}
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
            </Div>
            {estimatedY && <Div className={classes.resultCard}>
                <h2 className={classes.h2}>Resultado do Cálculo</h2>
                <Div className={classes.results}>
                    <h2 className={classes.h2}>{estimatedY}</h2>
                </Div>
            </Div>}
        </Div>
    );
};

export default FirstEquationPage;