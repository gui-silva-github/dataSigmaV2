import type { DiscreteDataPoint } from "../../types/DiscreteData";

export const filterTableData = (tableData: DiscreteDataPoint[]): DiscreteDataPoint[] => {
    return tableData.filter(row => row.xi !== 0 || row.fi !== 0)
}

export const processRawData = (textData: string): { Xi: number[], Fi: number[] } => {
    const sanitizedText = textData.replace(/[\s\n,;]+/g, ",");
    const values = sanitizedText.split(",").map(Number).filter(n => !isNaN(n));

    const frequencies: { [key: number]: number } = {};
    values.forEach(value => {
        frequencies[value] = (frequencies[value] || 0) + 1;
    });

    const Xi = Object.keys(frequencies).map(Number);
    const Fi = Object.values(frequencies);

    return { Xi, Fi };
}