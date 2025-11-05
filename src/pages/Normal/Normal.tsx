import React, { useContext, useEffect, useState, useRef } from "react";
import { StatsContext } from "../../context/StatsContext";
import { BsGraphUp, BsTrash } from "react-icons/bs";
import classes from './Normal.module.css'
import Div from "../../components/Div";
import * as CalcFunc from "../../utils/calc/vac/normal"
import * as CalcFunc2 from "../../utils/calc/discrete"
import * as CalcFunc3 from "../../utils/calc/class"
import { roundToDecimal } from "../../utils/calc/geral";

const NormalPage: React.FC = () => {
    const {
        textData, setTextData,
        tableData, setTableData,
        classData, setClassData,
        distributionNormalData,
        setDistributionNormalData,
        probabilityDistributionNormalData,
        setProbabilityDistributionNormalData,
    } = useContext(StatsContext);

    const { mean, size, desDefault } = distributionNormalData;

    const [numberValue, setNumberValue] = useState("um")
    const [firstOperator, setFirstOperator] = useState("<")
    const [secondOperator, setSecondOperator] = useState("<")
    const [onlyOperator, setOnlyOperator] = useState(">")

    const [inputMethod, setInputMethod] = useState<'mean-des-n' | 'xi-fi' | 'li-ls-fi' | 'textarea'>('mean-des-n');

    const [meanDiscrete, setMeanDiscrete] = useState(0)
    const [modaDiscrete, setModaDiscrete] = useState(0)
    const [medianaDiscrete, setMedianaDiscrete] = useState(0)

    const [medianaClass, setMedianaClass] = useState(0)
    const [modaBruta, setModaBruta] = useState<number[]>([])
    const [modaCzuber, setModaCzuber] = useState<number[]>([])

    const [probabilityNormalResult, setProbabilityNormalResult] = useState(0)

    const processData = () => {
        const filteredClassData = classData.filter(row => row.li !== 0 || row.ls !== 0 || row.fi !== 0);
        filteredClassData.sort((a, b) => a.ls - b.ls);

        const Li = filteredClassData.map(row => row.li);
        const Ls = filteredClassData.map(row => row.ls);
        const FiClass = filteredClassData.map(row => row.fi);

        const Pmi = CalcFunc3.calcPontoMedio(Li, Ls);

        const Fa: number[] = [];
        let cumulativeFrequency = 0;
        FiClass.forEach(f => {
            cumulativeFrequency += f;
            Fa.push(cumulativeFrequency);
        });

        return { Li, Ls, FiClass, Pmi, Fa };
    };

    useEffect(() => {
        const { Li, Ls, FiClass, Pmi } = processData();

        const amplitudes = CalcFunc3.calcAmplitudeClasse(Li, Ls)

        const filteredTableData = tableData.filter(row => row.xi !== 0 || row.fi !== 0);

        const XiTable = filteredTableData.map(row => row.xi);
        const FiTable = filteredTableData.map(row => row.fi);

        const sanitizedText = textData.replace(/[\s\n,;]+/g, ",");
        const values = sanitizedText.split(",").map(Number).filter(n => !isNaN(n));

        const frequencies: { [key: number]: number } = {};
        values.forEach(value => {
            frequencies[value] = (frequencies[value] || 0) + 1;
        });

        const Xi = Object.keys(frequencies).map(Number);
        const Fi = Object.values(frequencies);

        if (numberValue === "um") {
            switch (inputMethod) {
                case 'mean-des-n':
                    const valueProbabilityDes = CalcFunc.calcProbabilityNormalData1(mean!, size!, desDefault!, probabilityDistributionNormalData.a, onlyOperator)
                    setProbabilityNormalResult(valueProbabilityDes)
                    break;
                case 'xi-fi':
                    const meanValue = CalcFunc2.calcMean(XiTable, FiTable)
                    const modaValue = CalcFunc2.calcModaUnique(XiTable, FiTable)
                    const medianaValue = CalcFunc2.calcMediana(XiTable, FiTable)

                    const sizeValue = CalcFunc2.amostraLength(FiTable)
                    const variancyValue = CalcFunc2.calcVariancia(XiTable, FiTable)
                    const sValue = CalcFunc2.calcDesvioPadrao(variancyValue)

                    setMeanDiscrete(meanValue)
                    setModaDiscrete(modaValue)
                    setMedianaDiscrete(medianaValue)

                    const valueProbabilityXiFi = CalcFunc.calcProbabilityNormalData1(meanValue, sizeValue, sValue, probabilityDistributionNormalData.a, onlyOperator)
                    setProbabilityNormalResult(valueProbabilityXiFi)
                    break;
                case 'li-ls-fi':
                    const meanValueClass = CalcFunc2.calcMean(Pmi, FiClass)
                    const desDefaultClass = CalcFunc2.calcDesvioPadrao(CalcFunc2.calcVariancia(Pmi, FiClass))
                    const sizeClass = CalcFunc2.amostraLength(FiClass)

                    const medianaValueClass = CalcFunc3.calcMedianaClasses(Li, Ls, FiClass)
                    const modaBruta = CalcFunc2.calcModa(Pmi, FiClass)
                    const modaCzuber = CalcFunc3.calcModaCzuber(Li, FiClass, amplitudes)

                    setMedianaClass(medianaValueClass as number)
                    setModaBruta(modaBruta as number[])
                    setModaCzuber(modaCzuber as number[])

                    const valueProbabilityLiLs = CalcFunc.calcProbabilityNormalData1(meanValueClass, sizeClass, desDefaultClass, probabilityDistributionNormalData.a, onlyOperator)
                    setProbabilityNormalResult(valueProbabilityLiLs)
                    break;
                case 'textarea':
                    const meanValueText = CalcFunc2.calcMean(Xi, Fi)
                    const modaValueText = CalcFunc2.calcModaDadosBrutosUnique(values)
                    const medianaValueText = CalcFunc2.calcMedianaDadosBrutos(values)

                    const sizeValueText = CalcFunc2.amostraLength(Fi)
                    const variancyValueText = CalcFunc2.calcVariancia(Xi, Fi)
                    const sValueText = CalcFunc2.calcDesvioPadrao(variancyValueText)

                    setMeanDiscrete(meanValueText)
                    setModaDiscrete(modaValueText)
                    setMedianaDiscrete(medianaValueText)

                    const valueProbabilityXiFiText = CalcFunc.calcProbabilityNormalData1(meanValueText, sizeValueText, sValueText, probabilityDistributionNormalData.a, onlyOperator)
                    setProbabilityNormalResult(valueProbabilityXiFiText)
                    break;
            }
        } else {
            switch (inputMethod) {
                case 'mean-des-n':
                    const valueProbabilityTwo = CalcFunc.calcProbabilityNormalData2(mean!, size!, desDefault!, probabilityDistributionNormalData.a, probabilityDistributionNormalData.b!, firstOperator, secondOperator)
                    setProbabilityNormalResult(valueProbabilityTwo)
                    break;
                case 'xi-fi':
                    const meanValue = CalcFunc2.calcMean(XiTable, FiTable)
                    const modaValue = CalcFunc2.calcModaUnique(XiTable, FiTable)
                    const medianaValue = CalcFunc2.calcMediana(XiTable, FiTable)

                    const sizeValue = CalcFunc2.amostraLength(FiTable)
                    const variancyValue = CalcFunc2.calcVariancia(XiTable, FiTable)
                    const sValue = CalcFunc2.calcDesvioPadrao(variancyValue)

                    setMeanDiscrete(meanValue)
                    setModaDiscrete(modaValue)
                    setMedianaDiscrete(medianaValue)

                    const valueProbabilityXiFi = CalcFunc.calcProbabilityNormalData2(meanValue, sizeValue, sValue, probabilityDistributionNormalData.a, probabilityDistributionNormalData.b!, firstOperator, secondOperator)
                    setProbabilityNormalResult(valueProbabilityXiFi)
                    break;
                case 'li-ls-fi':
                    const meanValueClass = CalcFunc2.calcMean(Pmi, FiClass)
                    const desDefaultClass = CalcFunc2.calcDesvioPadrao(CalcFunc2.calcVariancia(Pmi, FiClass))
                    const sizeClass = CalcFunc2.amostraLength(FiClass)

                    const medianaValueClass = CalcFunc3.calcMedianaClasses(Li, Ls, FiClass)
                    const modaBruta = CalcFunc2.calcModa(Pmi, FiClass)
                    const modaCzuber = CalcFunc3.calcModaCzuber(Li, FiClass, amplitudes)

                    setMedianaClass(medianaValueClass as number)
                    setModaBruta(modaBruta as number[])
                    setModaCzuber(modaCzuber as number[])

                    const valueProbabilityLiLs = CalcFunc.calcProbabilityNormalData2(meanValueClass, sizeClass, desDefaultClass, probabilityDistributionNormalData.a, probabilityDistributionNormalData.b!, firstOperator, secondOperator)
                    setProbabilityNormalResult(valueProbabilityLiLs)
                    break;
                case 'textarea':
                    const meanValueText = CalcFunc2.calcMean(Xi, Fi)
                    const modaValueText = CalcFunc2.calcModaDadosBrutosUnique(values)
                    const medianaValueText = CalcFunc2.calcMedianaDadosBrutos(values)

                    const sizeValueText = CalcFunc2.amostraLength(Fi)
                    const variancyValueText = CalcFunc2.calcVariancia(Xi, Fi)
                    const sValueText = CalcFunc2.calcDesvioPadrao(variancyValueText)

                    setMeanDiscrete(meanValueText)
                    setModaDiscrete(modaValueText)
                    setMedianaDiscrete(medianaValueText)

                    const valueProbabilityXiFiText = CalcFunc.calcProbabilityNormalData2(meanValueText, sizeValueText, sValueText, probabilityDistributionNormalData.a, probabilityDistributionNormalData.b!, firstOperator, secondOperator)
                    setProbabilityNormalResult(valueProbabilityXiFiText)
                    break;
            }
        }
    }, [
        mean, size, desDefault,
        onlyOperator, firstOperator, secondOperator,
        textData, tableData, classData,
        probabilityDistributionNormalData.a,
        probabilityDistributionNormalData.b,
        numberValue, inputMethod
    ]);

    const xiRefs = useRef<(HTMLInputElement | null)[]>([]);
    const fiRefs = useRef<(HTMLInputElement | null)[]>([]);

    useEffect(() => {
        if (classData.length === 0) {
            handleAddClassRow()
        }
        const lastRowIndex = classData.length - 1;
        if (fiRefs.current[lastRowIndex]) {
            if (lastRowIndex !== 0) {
                fiRefs.current[lastRowIndex]?.focus();
            }
        }
    }, [classData.length]);

    useEffect(() => {
        if (tableData.length === 0) {
            handleAddRow()
        }
        const lastRowIndex2 = tableData.length - 1;
        if (xiRefs.current[lastRowIndex2]) {
            xiRefs.current[lastRowIndex2]?.focus();
        }
    }, [tableData.length]);

    const liRefs = useRef<(HTMLInputElement | null)[]>([]);

    const handleTableChange = (index: number, field: "xi" | "fi", value: string) => {
        const updated = [...tableData];
        updated[index][field] = Number(value);
        setTableData(updated);
    };

    const handleRemoveRow = (index: number) => {
        const updated = tableData.filter((_, i) => i !== index);
        setTableData(updated);
    };

    const handleRemoveClassRow = (index: number) => {
        const updated = classData.filter((_, i) => i !== index);
        setClassData(updated);
    };

    const handleAddRow = () => {
        setTableData([...tableData, { xi: 0, fi: 0 }]);
    };

    const handleAddClassRow = () => {
        if (classData.length > 0) {
            const lastRow = classData[classData.length - 1];
            const amplitude = roundToDecimal(lastRow.ls - lastRow.li, 2);
            const newLi = lastRow.ls;
            const newLs = roundToDecimal(lastRow.ls + amplitude, 10);
            setClassData([...classData, { li: newLi, ls: newLs, fi: 0 }]);
        } else {
            setClassData([...classData, { li: 0, ls: 0, fi: 0 }]);
        }
    };

    const handleEnterKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleAddRow();
        }
    };

    const handleEnterClassKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleAddClassRow();
        }
    };

    const handleClassChange = (index: number, field: "li" | "ls" | "fi", value: string) => {
        const updated = [...classData]
        updated[index][field] = Number(value)
        setClassData(updated)
    }

    const handleInputChange = (field: "mean" | "size" | "desDefault" | "xi" | "fi" | "li" | "ls" | "fi2" | "xi2", value: string) => {
        const numValue = parseFloat(value);

        setDistributionNormalData(prevData => ({
            ...prevData,
            [field]: isNaN(numValue) ? 0 : numValue,
        }));
    };

    return (
        <Div className="section">
            <Div className="flex flex-wrap justify-center align-center gap">
                <Div className={classes.inputCard}>
                    <Div className="flex justify-between align-center">
                        <h2 className={classes.h2}>Distribuição Normal</h2>
                        <select
                            value={inputMethod}
                            onChange={(e) => setInputMethod(e.target.value as 'xi-fi' | 'li-ls-fi' | 'textarea' | 'mean-des-n')}
                            className={classes.selectMethod}
                        >
                            <option value="mean-des-n">Média | Tamanho | Desvio Padrão</option>
                            <option value="xi-fi">Dados Agrupados (Xi | Fi)</option>
                            <option value="textarea">Dados Brutos (Texto)</option>
                            <option value="li-ls-fi">Dados em Classes (Li | Ls | Fi)</option>
                        </select>
                    </Div>
                    <Div className={classes.inputUniform}>
                        <Div id="table-body">
                            {inputMethod === 'mean-des-n' && (
                                <Div className={`${classes.rowInput}`}>
                                    <Div className={classes.tsInputContainer}>
                                        <label className={classes.tsInputLabel}>Valor da Média</label>
                                        <input
                                            type="number"
                                            className={classes.input}
                                            value={distributionNormalData.mean === 0 ? "" : distributionNormalData.mean}
                                            onChange={e => handleInputChange("mean", e.target.value)}
                                        />
                                    </Div>
                                    <Div className={classes.tsInputContainer}>
                                        <label className={classes.tsInputLabel}>Tamanho da Amostra</label>
                                        <input
                                            type="number"
                                            className={classes.input}
                                            value={distributionNormalData.size === 0 ? "" : distributionNormalData.size}
                                            onChange={e => handleInputChange("size", e.target.value)}
                                        />
                                    </Div>
                                    <Div className={classes.tsInputContainer}>
                                        <label className={classes.tsInputLabel}>Valor do Desvio Padrão</label>
                                        <input
                                            type="number"
                                            className={classes.input}
                                            value={distributionNormalData.desDefault === 0 ? "" : distributionNormalData.desDefault}
                                            onChange={e => handleInputChange("desDefault", e.target.value)}
                                        />
                                    </Div>
                                </Div>
                            )}
                            {inputMethod === 'xi-fi' && (
                                <Div id="data-table" className={classes.maxHeight}>
                                    <Div className={classes['table-header']}>
                                        <Div className={classes.textCustom}>Xi (Valor)</Div>
                                        <Div className={classes.textCustom}>Fi (Freq.)</Div>
                                        <div className={`${classes.textCustom} ${classes.remove}`}></div>
                                        <div className={classes.addRow} onClick={handleAddRow}>
                                        </div>
                                    </Div>
                                    <Div id="table-body">
                                        {tableData.map((row, idx) => (
                                            <div key={idx} className={classes.row}>
                                                <input
                                                    type="number"
                                                    className={classes.tableInput}
                                                    placeholder="0"
                                                    value={row.xi === 0 ? "" : row.xi}
                                                    onChange={e => handleTableChange(idx, "xi", e.target.value)}
                                                    ref={el => { xiRefs.current[idx] = el }}
                                                />
                                                <input
                                                    type="number"
                                                    className={classes.tableInput}
                                                    placeholder="0"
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
                                            </div>
                                        ))}
                                    </Div>
                                </Div>
                            )}
                            {inputMethod === 'li-ls-fi' && (
                                <Div id="data-table" className={classes.maxHeightCustom}>
                                    <Div className={classes['table-header-classes']}>
                                        <Div className={classes.textCustom}>Li (Lim. Inferior)</Div>
                                        <Div className={classes.textCustom}>Ls (Lim. Superior)</Div>
                                        <Div className={classes.textCustom}>Fi (Freq. Individual)</Div>
                                        <div className={`${classes.text} ${classes.remove}`}></div>
                                    </Div>
                                    <Div id="table-body">
                                        {classData.map((row, idx) => (
                                            <Div key={idx} className={classes['row-classes']}>
                                                <input
                                                    type="number"
                                                    className={classes.tableInput}
                                                    placeholder="0"
                                                    value={row.li === 0 ? "" : row.li}
                                                    onChange={e => handleClassChange(idx, "li", e.target.value)}
                                                    ref={el => { liRefs.current[idx] = el }}
                                                />
                                                <input
                                                    type="number"
                                                    className={classes.tableInput}
                                                    placeholder="0"
                                                    value={row.ls === 0 ? "" : row.ls}
                                                    onChange={e => handleClassChange(idx, "ls", e.target.value)}
                                                />
                                                <input
                                                    type="number"
                                                    className={classes.tableInput}
                                                    placeholder="0"
                                                    value={row.fi === 0 ? "" : row.fi}
                                                    onChange={e => handleClassChange(idx, "fi", e.target.value)}
                                                    ref={el => { fiRefs.current[idx] = el }}
                                                    onKeyDown={handleEnterClassKey}
                                                />
                                                <Div className={classes['remove-classes']}>
                                                    <button
                                                        onClick={() => handleRemoveClassRow(idx)}
                                                        className={classes.removeButton}
                                                    >
                                                        <BsTrash size={22} />
                                                    </button>
                                                </Div>
                                            </Div>
                                        ))}
                                    </Div>
                                </Div>
                            )}
                            {inputMethod === 'textarea' && (
                                <Div id="data-textarea">
                                    <textarea
                                        id="text-input"
                                        className={classes.textarea}
                                        placeholder="Insira seus dados aqui separados por vírgulas, espaços ou novas linhas. Ex: 12, 15, -14, 10, -18, 20"
                                        value={textData}
                                        onChange={e => setTextData(e.target.value)}
                                    ></textarea>
                                </Div>
                            )}
                        </Div>
                    </Div>
                </Div>
            </Div>
            <Div>
                {inputMethod === 'xi-fi' || inputMethod === 'textarea' ? (
                    <>
                        <Div className={classes.results}>
                            <h2 className={classes.h2}>Média: {meanDiscrete}</h2>
                            <h2 className={classes.h2}>Moda: {modaDiscrete}</h2>
                            {isNaN(medianaDiscrete) ? (
                                <h2 className={classes.h2}>Mediana: {0}</h2>
                            ) : (
                                <h2 className={classes.h2}>Mediana: {medianaDiscrete}</h2>
                            )}
                        </Div>
                    </>
                ) : undefined}
                {inputMethod === 'li-ls-fi' ? (
                    <>
                        <Div className={classes.results}>
                            <h2 className={classes.h2}>Mediana: {medianaClass}</h2>
                            <h2 className={classes.h2}>Moda Bruta: {modaBruta?.join(', ')}</h2>
                            <h2 className={classes.h2}>Moda Czuber: {modaCzuber?.join(', ')}</h2>
                        </Div>
                    </>
                ) : undefined}
            </Div>
            <Div className={classes.probabilityCard}>
                <Div className="flex justify-between align-center">
                    <h2 className={classes.h2}>Probabilidade</h2>
                    <BsGraphUp size={30} className={classes.icon} />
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
                                            placeholder={`${probabilityDistributionNormalData.a}`}
                                            onChange={(e) => setProbabilityDistributionNormalData(prev => ({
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
                                            onChange={(e) => setProbabilityDistributionNormalData(prev => {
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
                                                placeholder={`${probabilityDistributionNormalData.a}`}
                                                onChange={(e) => setProbabilityDistributionNormalData(prev => ({
                                                    ...prev,
                                                    a: Number(e.target.value) || 0
                                                }))}
                                            />
                                        </Div>
                                    </>)}
                            <span className={classes.result}>{
                                (probabilityNormalResult ?? 100).toFixed(2) + '%'
                            }</span>
                        </Div>
                    </Div>
                </Div>
            </Div>
        </Div>
    )
}

export default NormalPage;