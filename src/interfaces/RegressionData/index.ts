import type { FirstEquationDataPoint } from "../../types/FirstEquationData";
import type { ModelFirstEquation } from "../../types/ModelFirstEquation";

export interface IRegressionData {
    firstEquationData: FirstEquationDataPoint[];
    setFirstEquationData: React.Dispatch<React.SetStateAction<FirstEquationDataPoint[]>>;
    modelFirstEquationData: ModelFirstEquation;
    setModelFirstEquationData: React.Dispatch<React.SetStateAction<ModelFirstEquation>>;
    estimatedY: string;
    setEstimatedY: React.Dispatch<React.SetStateAction<string>>;
    rValue: number;
    setRValue: React.Dispatch<React.SetStateAction<number>>;
}