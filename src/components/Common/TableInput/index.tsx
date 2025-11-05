import React from 'react';
import { BsPlusCircleFill } from 'react-icons/bs';
import classes from '../../../pages/Normal/Normal.module.css'; 
import type { DiscreteDataPoint } from '../../../types/DiscreteData';
import { InputRow } from '../InputRow';

interface TableInputProps {
    tableData: DiscreteDataPoint[];
    handleTableChange: (index: number, field: "xi" | "fi", value: string) => void;
    handleRemoveRow: (index: number) => void;
    handleAddRow: () => void;
    handleEnterKey: (addFunc: () => void) => (e: React.KeyboardEvent<HTMLInputElement>) => void;
    xiRefs: React.MutableRefObject<(HTMLInputElement | null)[]>;
    fiRefs: React.MutableRefObject<(HTMLInputElement | null)[]>;
}

export const TableInput: React.FC<TableInputProps> = ({
    tableData, handleTableChange, handleRemoveRow, handleAddRow, handleEnterKey, xiRefs, fiRefs
}) => (
    <div id="data-table">
        <div className="table-header">
            <div className={classes.text}>Xi (Valor)</div>
            <div className={classes.text}>Fi (Freq.)</div>
            <div className={classes.text}>Ação</div>
        </div>
        <div id="table-body">
            {tableData.map((row, idx) => (
                <InputRow
                    key={idx}
                    index={idx}
                    onRemove={() => handleRemoveRow(idx)}
                    fields={[
                        {
                            label: "Xi",
                            value: row.xi,
                            onChange: (v) => handleTableChange(idx, "xi", v),
                            ref: el => { xiRefs.current[idx] = el; }
                        },
                        {
                            label: "Fi",
                            value: row.fi,
                            onChange: (v) => handleTableChange(idx, "fi", v),
                            ref: el => { fiRefs.current[idx] = el; },
                            onKeyDown: handleEnterKey(handleAddRow)
                        }
                    ]}
                />
            ))}
        </div>
        <div className={classes.addRow} onClick={handleAddRow}>
            <BsPlusCircleFill size={26} />
            Adicionar Linha
        </div>
    </div>
);