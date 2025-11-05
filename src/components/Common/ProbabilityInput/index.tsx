import React from 'react';
import { BsTable } from "react-icons/bs";
import classes from '../../../pages/Normal/Normal.module.css'; 
import Div from "../../../components/Div"; 

interface ProbabilityInputProps {
    numberValue: "um" | "dois"; 
    setNumberValue: (value: "um" | "dois") => void;
    onlyOperator: string;
    setOnlyOperator: (value: string) => void;
    firstOperator: string;
    setFirstOperator: (value: string) => void;
    secondOperator: string;
    setSecondOperator: (value: string) => void;

    a: number; 
    b: number | undefined; 

    handleProbabilityChange: (field: "a" | "b", value: string) => void; 

    probabilityNormalResult: number;
}

const ProbabilityInput: React.FC<ProbabilityInputProps> = ({
    numberValue,
    setNumberValue,
    onlyOperator,
    setOnlyOperator,
    firstOperator,
    setFirstOperator,
    secondOperator,
    setSecondOperator,
    handleProbabilityChange,
    probabilityNormalResult,
}) => {
    return (
        <Div className={classes.probabilityCard}>
            <Div className="flex justify-between align-center">
                <h2 className={classes.h2}>Probabilidade</h2>
                <BsTable size={30} className={classes.icon} />
            </Div>
            <Div className={classes.inputUniform}>
                <Div className='table-header'>
                    <Div className={`${classes.probabilityInput}`}>
                        <label>
                            <input
                                onClick={() => setNumberValue("um")}
                                type="radio"
                                name="opcao"
                                value="um"
                                defaultChecked={numberValue === "um"}
                            /> <h1>1</h1>
                        </label>
                        <label>
                            <input
                                onClick={() => setNumberValue("dois")}
                                type="radio"
                                name="opcao"
                                value="dois"
                                defaultChecked={numberValue === "dois"}
                            /> <h1>2</h1>
                        </label>

                        {numberValue === "dois" ? (
                            <>
                                <Div className={classes.operators}>
                                    <input
                                        type="number"
                                        className={classes.inputProb}
                                        placeholder="0"
                                        onChange={(e) => handleProbabilityChange("a", e.target.value)}
                                    />

                                    <select value={firstOperator} onChange={(e) => setFirstOperator(e.target.value)}>
                                        <option value="<">&lt;</option>
                                        <option value="<=">&lt;=</option>
                                    </select>

                                    <h1 className="fixo">x</h1>

                                    <select value={secondOperator} onChange={(e) => setSecondOperator(e.target.value)}>
                                        <option value="<">&lt;</option>
                                        <option value="<=">&lt;=</option>
                                    </select>

                                    <input
                                        type="number"
                                        className={classes.inputProb}
                                        placeholder="0"
                                        onChange={(e) => handleProbabilityChange("b", e.target.value)}
                                    />
                                </Div>
                            </>
                        ) : (
                            <>
                                <Div className={classes.operators}>
                                    <h1 className="fixo">x</h1>

                                    <select value={onlyOperator} onChange={(e) => setOnlyOperator(e.target.value)}>
                                        <option value=">">&gt;</option>
                                        <option value="<">&lt;</option>
                                        <option value=">=">&gt;=</option>
                                        <option value="<=">&lt;=</option>
                                        <option value="=">=</option>
                                    </select>

                                    <input
                                        type="number"
                                        className={classes.inputProb}
                                        placeholder="0"
                                        onChange={(e) => handleProbabilityChange("a", e.target.value)}
                                    />
                                </Div>
                            </>
                        )}
                        <span className={classes.result}>
                            {probabilityNormalResult ? `${probabilityNormalResult.toFixed(2)}%` : '0'}
                        </span>
                    </Div>
                </Div>
            </Div>
        </Div>
    );
}

export default ProbabilityInput;