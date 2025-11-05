import React, { useContext, useEffect, useRef } from "react"
import { StatsContext } from "../../context/StatsContext";
import * as CalcFunc1 from "../../utils/calc/class"
import * as CalcFunc2 from "../../utils/calc/discrete"
import "../Section.css"
import classes from "./Class.module.css"
import { BsPlusCircleFill, BsListCheck, BsTrash } from "react-icons/bs";
import { FaGripLines } from "react-icons/fa";
import { FrequencyChart } from "../../components/Charts/FrequencyChart";
import { CumulativeFrequencyChart } from "../../components/Charts/CumulativeFrequencyChart";
import { Results } from "../../components/Results/Results";
import { useHandleCheckboxChange, useHandleSelectAllClass } from "../../utils/selection";
import type { ResultItem } from "../../interfaces/ResultItem";
import { roundToDecimal } from "../../utils/calc/geral";
import Div from "../../components/Div";

const ClassPage: React.FC = () => {
  const {
    classData,
    setClassData,
    unitMeasure,
    setUnitMeasure,
    results,
    setResults,
    selectedMeasures,
  } = useContext(StatsContext)

  const processData = () => {
    const filteredClassData = classData.filter(row => row.li !== 0 || row.ls !== 0 || row.fi !== 0);
    filteredClassData.sort((a, b) => a.ls - b.ls);

    const Li = filteredClassData.map(row => row.li);
    const Ls = filteredClassData.map(row => row.ls);
    const Fi = filteredClassData.map(row => row.fi);

    const Pmi = CalcFunc1.calcPontoMedio(Li, Ls);

    const Fa: number[] = [];
    let cumulativeFrequency = 0;
    Fi.forEach(f => {
      cumulativeFrequency += f;
      Fa.push(cumulativeFrequency);
    });

    return { Li, Ls, Fi, Pmi, Fa };
  };

  useEffect(() => {
    const { Li, Ls, Fi, Pmi } = processData();

    if (Li.length === 0 || Ls.length === 0) {
      setResults([]);
      return;
    }

    const amplitudes = CalcFunc1.calcAmplitudeClasse(Li, Ls)

    const newResults: ResultItem[] = [];

    selectedMeasures.forEach(measure => {
      switch (measure) {
        case "Moda Bruta":
          const modaBruta = CalcFunc2.calcModa(Pmi, Fi) as number[];
          newResults.push({
            label: "Moda Bruta",
            value: `${CalcFunc2.getMeanType(modaBruta)}: (${modaBruta.join(", ")}) ${unitMeasure}`,
          });
          break;
        case "Moda de Czuber":
          const modaCzuber = CalcFunc1.calcModaCzuber(Li, Fi, amplitudes) as number[];
          newResults.push({
            label: "Moda de Czuber",
            value: `${CalcFunc2.getMeanType(modaCzuber)}: (${modaCzuber.join(", ")}) ${unitMeasure}`,
          });
          break;
        case "Média":
          newResults.push({ label: "Média", value: `${CalcFunc2.calcMean(Pmi, Fi)} ${unitMeasure}` });
          break;
        case "Mediana":
          newResults.push({ label: "Mediana", value: `${CalcFunc1.calcMedianaClasses(Li, Ls, Fi)} ${unitMeasure}` });
          break;
        case "Variância":
          newResults.push({ label: "Variância", value: `(${CalcFunc2.calcVariancia(Pmi, Fi)}${unitMeasure ? ' ' + unitMeasure : ''})${unitMeasure ? '²' : ''}` });
          break;
        case "Desvio Padrão":
          newResults.push({
            label: "Desvio Padrão",
            value: `${CalcFunc2.calcDesvioPadrao(CalcFunc2.calcVariancia(Pmi, Fi))} ${unitMeasure}`,
          });
          break;
        case "Coeficiente de Variação":
          newResults.push({
            label: "Coeficiente de Variação",
            value: `${CalcFunc2.calcCoeficienteVariacao(
              CalcFunc2.calcDesvioPadrao(CalcFunc2.calcVariancia(Pmi, Fi)),
              CalcFunc2.calcMean(Pmi, Fi)
            )}%`,
          });
          break;
      }
    });

    setResults(newResults);
  }, [classData, selectedMeasures, unitMeasure, setResults])

  const liRefs = useRef<(HTMLInputElement | null)[]>([]);
  const fiRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    const lastRowIndex = classData.length - 1;
    if (fiRefs.current[lastRowIndex]) {
      if (lastRowIndex !== 0) {
        fiRefs.current[lastRowIndex]?.focus();
      }
    }
  }, [classData.length]);


  const handleClassChange = (index: number, field: "li" | "ls" | "fi", value: string) => {
    const updated = [...classData]
    updated[index][field] = Number(value)
    setClassData(updated)
  }

  const handleRemoveRow = (index: number) => {
    const updated = classData.filter((_, i) => i !== index)
    setClassData(updated)
  }

  const handleAddRow = () => {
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

  const handleCheckboxChange = useHandleCheckboxChange()

  const handleSelectAllClass = useHandleSelectAllClass()

  const { Li, Ls, Fi, Pmi, Fa } = processData();

  return (
    <Div className="section">
      <Div className="flex flex-wrap justify-center gap">
        <Div className={classes.inputCard}>
          <Div className="flex justify-between">
            <h2 className={classes.h2}>Entrada de Dados</h2>
            <FaGripLines size={30} className={classes.icon} />
          </Div>
          <Div className={classes.unit}>
            <span>Unidade:</span>
            <input
              type="text"
              className={classes.input}
              placeholder="Ex: cm, kg, m..."
              value={unitMeasure}
              onChange={e => setUnitMeasure(e.target.value)}
            />
          </Div>
          <Div id="data-table">
            <Div className="table-header">
              <Div className={classes.text}>Li (Lim. inferior)</Div>
              <Div className={classes.text}>Ls (Lim. Superior)</Div>
              <Div className={classes.text}>Fi (Freq. Individual)</Div>
              <Div className={`${classes.text} ${classes.action}`}>Ação</Div>
            </Div>
            <Div id="table-body">
              {classData.map((row, idx) => (
                <div key={idx} className={`table-row ${classes.row}`}>
                  <input
                    type="number"
                    className={classes.input}
                    placeholder={`${row.li}`}
                    value={row.li === 0 ? "" : row.li}
                    onChange={e => handleClassChange(idx, "li", e.target.value)}
                    ref={el => { liRefs.current[idx] = el }}
                  />
                  <input
                    type="number"
                    className={classes.input}
                    placeholder={`${row.ls}`}
                    value={row.ls === 0 ? "" : row.ls}
                    onChange={e => handleClassChange(idx, "ls", e.target.value)}
                  />
                  <input
                    type="number"
                    className={classes.input}
                    placeholder={`${row.fi}`}
                    value={row.fi === 0 ? "" : row.fi}
                    onChange={e => handleClassChange(idx, "fi", e.target.value)}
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
            <div className={classes.addRow} onClick={handleAddRow}>
              <BsPlusCircleFill size={26} />
              Adicionar Linha
            </div>
          </Div>
        </Div>

        <Div className={classes.outputCard}>
          <Div className={`flex justify-between ${classes.output}`}>
            <h2 className={classes.h2}>Saída de Dados</h2>
            <div className={classes.select}  onClick={handleSelectAllClass}>
              <BsListCheck size={30} className={classes.icon} />
              <span className={classes.span}>{selectedMeasures.length > 1 ? 'Desselecionar Tudo' : 'Selecionar Tudo'}</span>
            </div>
          </Div>
          <Div className={classes.options}>
            {["Moda Bruta", "Moda de Czuber", "Média", "Mediana", "Variância", "Desvio Padrão", "Coeficiente de Variação"].map(opt => (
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
                <FrequencyChart Li={Li} Ls={Ls} Fi={Fi} Pmi={Pmi} />
              </Div>
              <Div className={classes.chart}>
                <CumulativeFrequencyChart Xi={Pmi} Fa={Fa} />
              </Div>
            </Div>
          </Div>
        </Div>
      )}
    </Div>
  );
};

export default ClassPage;