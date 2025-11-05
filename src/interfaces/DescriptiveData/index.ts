import type { ClassDataPoint } from "../../types/ClassData";
import type { DiscreteDataPoint } from "../../types/DiscreteData";

export interface IDescriptiveData {
    tableData: DiscreteDataPoint[];
    setTableData: React.Dispatch<React.SetStateAction<DiscreteDataPoint[]>>;
    textData: string;
    setTextData: React.Dispatch<React.SetStateAction<string>>;
    classData: ClassDataPoint[];
    setClassData: React.Dispatch<React.SetStateAction<ClassDataPoint[]>>;
}