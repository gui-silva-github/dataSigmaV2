import React from 'react';
import classes from '../../../pages/Normal/Normal.module.css'; 

interface TextAreaInputProps {
    textData: string;
    setTextData: (data: string) => void;
}

const TextAreaInput: React.FC<TextAreaInputProps> = ({
    textData,
    setTextData
}) => {
    return (
        <div id="data-textarea">
            <textarea
                id="text-input"
                className={classes.textarea}
                placeholder="Insira seus dados aqui separados por vírgulas, espaços ou novas linhas. Ex: 12, 15, -14, 10, -18, 20"
                value={textData}
                onChange={e => setTextData(e.target.value)}
            ></textarea>
        </div>
    );
}

export default TextAreaInput;