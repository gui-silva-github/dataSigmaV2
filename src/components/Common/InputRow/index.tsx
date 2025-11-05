import React from 'react';
import { BsTrash } from 'react-icons/bs';
import classes from '../../../pages/Normal/Normal.module.css'; 

interface InputRowProps {
    index: number;
    fields: {
        label: string;
        value: number | string;
        onChange: (value: string) => void;
        ref?: React.Ref<HTMLInputElement>;
        onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
    }[];
    onRemove: () => void;
}

export const InputRow: React.FC<InputRowProps> = ({ index, fields, onRemove }) => (
    <div key={index} className={`table-row ${classes.row}`}>
        {fields.map((field, i) => (
            <input
                key={i}
                type="number"
                className={classes.input}
                placeholder={String(field.value)}
                value={field.value === 0 ? "" : field.value}
                onChange={e => field.onChange(e.target.value)}
                ref={field.ref}
                onKeyDown={field.onKeyDown}
            />
        ))}
        <div className={classes.remove}>
            <button onClick={onRemove} className={classes.removeButton}>
                <BsTrash size={22} />
            </button>
        </div>
    </div>
);