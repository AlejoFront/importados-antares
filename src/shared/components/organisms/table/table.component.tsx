import { FC } from 'react';
import { Check, Pencil, Trash2, Loader2 } from 'lucide-react';
import './table.component.scss';
interface Column<T> {
    key: keyof T;
    header: string;
}

interface TableProps<T> {
    data: T[];
    columns: Column<T>[];
    onEdit?: (row: T) => void;
    onDelete?: (row: T) => void;
    className?: string;
    isEdit: boolean;
    isLoading: boolean;
    setIsEdit: any;
    editRowId?: string | number | null;
    setEditRowId?: (id: string | number | null) => void;
    onCancelEdit?: () => void;
}
export const Table = <T extends { id: string | number }>({
    data,
    columns,
    onEdit,
    onDelete,
    className,
    isEdit,
    setIsEdit,
    editRowId,
    setEditRowId,
    onCancelEdit,
    isLoading
}: TableProps<T>) => {
    return (
        <div className={`table-container ${className ? className : ''}`}>
            <table className="custom-table">
                <thead>
                    <tr>
                        {columns.map((col) => (
                            <th key={col.key as string}>{col.header}</th>
                        ))}
                        <th className="actions-header">Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        isLoading ? (
                            <tr>
                                <td colSpan={columns.length + 1} className="loading-cell">
                                    <Loader2 className="icon-spin" size={24} />
                                </td>
                            </tr>
                        )
                            : data.length === 0 ? (
                                <tr>
                                    <td colSpan={columns.length + 1} className="no-data">
                                        No hay datos disponibles
                                    </td>
                                </tr>
                            ) : (
                                data.map((row) => (
                                    <tr key={row.id}>
                                        {columns.map((col) => (
                                            <td key={col.key as string}>{String(row[col.key])}</td>
                                        ))}
                                        <td className="actions">

                                            {onEdit && (
                                                <button
                                                    className="btn-edit"
                                                    onClick={() => {
                                                        if (isEdit && editRowId === row.id) {
                                                            setIsEdit(false);
                                                            setEditRowId?.(null);
                                                            onCancelEdit?.();
                                                            return;
                                                        }
                                                        setIsEdit(true);
                                                        setEditRowId?.(row.id);
                                                        onEdit(row);
                                                    }}
                                                    disabled={isEdit && editRowId !== row.id}
                                                >
                                                    {editRowId === row.id && isEdit ? (
                                                        <Check size={16} />
                                                    ) : (
                                                        <Pencil size={16} />
                                                    )}
                                                </button>
                                            )}
                                            {onDelete && (
                                                <button
                                                    className="btn-delete"
                                                    onClick={() => onDelete(row)}
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))
                            )}
                </tbody>
            </table>
        </div>
    );
};