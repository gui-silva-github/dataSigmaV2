import React, { useEffect } from 'react';
import { BsPlusCircleFill, BsTrash } from "react-icons/bs";
import classes from '../../../pages/Normal/Normal.module.css'; 
import type { RefObject } from 'react';
import type { ClassDataPoint } from '../../../types/ClassData';

interface ClassTableInputProps {
    classData: ClassDataPoint[];
    handleClassChange: (index: number, field: "li" | "ls" | "fi", value: string) => void;
    handleRemoveClassRow: (index: number) => void;
    handleAddClassRow: () => void;
   
    liRefs: RefObject<(HTMLInputElement | null)[]>;
    fi2Refs: RefObject<(HTMLInputElement | null)[]>;
}

const ClassTableInput: React.FC<ClassTableInputProps> = ({
    classData,
    handleClassChange,
    handleRemoveClassRow,
    handleAddClassRow,
    liRefs, 
    fi2Refs, 
}) => {
    const handleEnterClassKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleAddClassRow();
        }
    };

    useEffect(() => {
        const lastRowIndex = classData.length - 1;
        if (fi2Refs.current[lastRowIndex]) {
            if (lastRowIndex !== 0) {
                fi2Refs.current[lastRowIndex]?.focus();
            }
        }
    }, [classData.length]);

    return (
        <div id="data-table">
            <div className="table-header">
                <div className={classes.text}>Li (Lim. inferior)</div>
                <div className={classes.text}>Ls (Lim. Superior)</div>
                <div className={classes.text}>Fi (Freq. Individual)</div>
                <div className={`${classes.text} ${classes.action}`}>Ação</div>
            </div>
            <div id="table-body">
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
                            ref={el => { fi2Refs.current[idx] = el }}
                            onKeyDown={handleEnterClassKey}
                        />
                        <div className={classes.remove}>
                            <button
                                onClick={() => handleRemoveClassRow(idx)}
                                className={classes.removeButton}
                            >
                                <BsTrash size={22} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
            <div className={classes.addRow} onClick={handleAddClassRow}>
                <BsPlusCircleFill size={26} />
                Adicionar Linha
            </div>
        </div>
    );
}

export default ClassTableInput;