import { StatsContext } from "../../context/StatsContext"
import { useContext } from 'react'

export const useHandleCheckboxChange = () => {
    const { selectedMeasures, setSelectedMeasures } = useContext(StatsContext)

    const handleCheckboxChange = (measure: string) => {
        if (selectedMeasures.includes(measure)) {
            setSelectedMeasures(selectedMeasures.filter(m => m !== measure));
        } else {
            setSelectedMeasures([...selectedMeasures, measure]);
        }
    };

    return handleCheckboxChange
}

export const useHandleSelectAll = () => {
    const { selectedMeasures, setSelectedMeasures } = useContext(StatsContext)

    const handleSelectAll = () => {
        if (selectedMeasures.length === 0) {
            setSelectedMeasures(["Moda", "Média", "Mediana", "Variância", "Desvio Padrão", "Coeficiente de Variação"])
        } else {
            setSelectedMeasures([])
        }
    }

    return handleSelectAll
}

export const useHandleSelectAllClass = () => {
    const { selectedMeasures, setSelectedMeasures } = useContext(StatsContext)

    const handleSelectAllClass = () => {
        if (selectedMeasures.length === 0) {
            setSelectedMeasures(["Moda Bruta", "Moda de Czuber", "Média", "Mediana", "Variância", "Desvio Padrão", "Coeficiente de Variação"])
        } else {
            setSelectedMeasures([])
        }
    }

    return handleSelectAllClass
}

export const useHandleSelectAllUniform = () => {
    const { selectedMeasures, setSelectedMeasures } = useContext(StatsContext)

    const handleSelectAllUniform = () => {
        if (selectedMeasures.length === 0) {
            setSelectedMeasures(["Média", "Variância", "Desvio Padrão", "Coeficiente de Variação"])
        } else {
            setSelectedMeasures([])
        }
    }

    return handleSelectAllUniform
}

export const useHandleSelectAllBinomial = () => {
    const { selectedMeasures, setSelectedMeasures } = useContext(StatsContext)

    const handleSelectAllBinomial = () => {
        if (selectedMeasures.length === 0) {
            setSelectedMeasures(["Média", "Variância", "Desvio Padrão", "Coeficiente de Variação"])
        } else {
            setSelectedMeasures([])
        }
    }

    return handleSelectAllBinomial
}

export const useHandleSelectAllPoisson = () => {
    const { selectedMeasures, setSelectedMeasures } = useContext(StatsContext)

    const handleSelectAllPoisson = () => {
        if (selectedMeasures.length === 0) {
            setSelectedMeasures(["Desvio Padrão", "Coeficiente de Variação"])
        } else {
            setSelectedMeasures([])
        }
    }

    return handleSelectAllPoisson
}