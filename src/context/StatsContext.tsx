import { createContext, useState } from "react";

import type { ReactNode } from "react";
import type { Result } from "../interfaces/Result";
import type { IDescriptiveData } from "../interfaces/DescriptiveData";
import type { IProbabilityData } from "../interfaces/ProbabilityData";
import type { IRegressionData } from "../interfaces/RegressionData";
import type { IStatsResult } from "../interfaces/StatsResult";
import type { IMeasure } from "../interfaces/Measures";
import type { IUnitMeasure } from "../interfaces/UnitMeasure";
import type { NormalData } from "../types/NormalData";

interface StatsContextProps extends
  IUnitMeasure,
  IDescriptiveData,
  IProbabilityData,
  IRegressionData,
  IMeasure,
  IStatsResult {
}

export const StatsContext = createContext<StatsContextProps>({} as StatsContextProps);

export const StatsProvider = ({ children }: { children: ReactNode }) => {
  const [tableData, setTableData] = useState([{ xi: 0, fi: 0 }]);
  const [textData, setTextData] = useState("");
  const [classData, setClassData] = useState([{ li: 0, ls: 0, fi: 0 }]);

  const [unitMeasure, setUnitMeasure] = useState("");
  const [selectedMeasures, setSelectedMeasures] = useState<string[]>([]);
  const [results, setResults] = useState<Result[] | null>(null);

  const [distributionUniformData, setDistributionUniformData] = useState({ a: 0, b: 0 })
  const [probabilityDistributionUniformData, setProbabilityDistributionUniformData] =
    useState<{ a: number, b?: number | undefined }>({ a: 0, b: undefined });
  const [distributionExponencialData, setDistributionExponencialData] = useState({ a: 0 })
  const [probabilityDistributionExponencialData, setProbabilityDistributionExponencialData] =
    useState<{ a: number, b?: number | undefined }>({ a: 0, b: undefined });
  const [distributionNormalData, setDistributionNormalData] = useState<NormalData>({ mean: 0, size: 0, desDefault: 0, xi: 0, fi: 0, li: [], ls: [], fi2: [], xi2: [] });
  const [probabilityDistributionNormalData, setProbabilityDistributionNormalData] = 
    useState<{ a: number, b?: number | undefined }>({ a: 0, b: undefined });

  const [distributionBinomialData, setDistributionBinomialData] = useState({ space: 0, successProbability: 0 })
  const [probabilityDistributionBinomialData, setProbabilityDistributionBinomialData] =
    useState<{  a: number, b?: number | undefined }>({ a: 0, b: undefined });
  const [distributionPoissonData, setDistributionPoissonData] = useState({ mean: 0 })
  const [probabilityDistributionPoissonData, setProbabilityDistributionPoissonData] =
    useState<{ a: number, b?: number | undefined }>({ a: 0, b: undefined });

  const [firstEquationData, setFirstEquationData] = useState([{ x: 0, y: 0 }]);
  const [modelFirstEquationData, setModelFirstEquationData] =
    useState<{ a: number, b: number }>({ a: 0, b: 0 });
  const [estimatedY, setEstimatedY] = useState<string>("");
  const [rValue, setRValue] = useState(0);

  return (
    <StatsContext.Provider
      value={{
        tableData, setTableData,
        textData, setTextData,
        classData, setClassData,

        selectedMeasures, setSelectedMeasures,
        unitMeasure, setUnitMeasure,
        results, setResults,

        distributionUniformData, setDistributionUniformData,
        probabilityDistributionUniformData, setProbabilityDistributionUniformData,

        distributionExponencialData, setDistributionExponencialData,
        probabilityDistributionExponencialData, setProbabilityDistributionExponencialData,
        
        distributionNormalData, setDistributionNormalData,
        probabilityDistributionNormalData, setProbabilityDistributionNormalData,

        distributionBinomialData, setDistributionBinomialData,
        probabilityDistributionBinomialData, setProbabilityDistributionBinomialData,

        distributionPoissonData, setDistributionPoissonData,
        probabilityDistributionPoissonData, setProbabilityDistributionPoissonData,

        firstEquationData, setFirstEquationData,
        modelFirstEquationData, setModelFirstEquationData,
        estimatedY, setEstimatedY,
        rValue, setRValue,
      }}
    >
      {children}
    </StatsContext.Provider>
  );
};