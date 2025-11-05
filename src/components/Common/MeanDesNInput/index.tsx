import React from 'react';
import classes from '../../../pages/Normal/Normal.module.css'; 
import Div from "../../../components/Div"; 

interface MeanDesNInputProps {
    distributionNormalData: {
        mean?: number | undefined;
        size?: number | undefined;
        desDefault?: number | undefined;
    };
    handleInputChange: (field: "mean" | "size" | "desDefault", value: string) => void;
}

const MeanDesNInput: React.FC<MeanDesNInputProps> = ({
    distributionNormalData,
    handleInputChange
}) => {
    return (
        <Div className={`${classes.rowInput}`}>
            <input
                type="number"
                className={classes.input}
                placeholder="Valor da Média"
                value={distributionNormalData.mean === 0 ? "" : distributionNormalData.mean}
                onChange={e => handleInputChange("mean", e.target.value)}
            />
            <input
                type="number"
                className={classes.input}
                placeholder="Tamanho da Amostra"
                value={distributionNormalData.size === 0 ? "" : distributionNormalData.size}
                onChange={e => handleInputChange("size", e.target.value)}
            />
            <input
                type="number"
                className={classes.input}
                placeholder="Valor do Desvio Padrão"
                value={distributionNormalData.desDefault === 0 ? "" : distributionNormalData.desDefault}
                onChange={e => handleInputChange("desDefault", e.target.value)}
            />
        </Div>
    );
}

export default MeanDesNInput;