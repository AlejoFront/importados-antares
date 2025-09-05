import { Fragment, useState } from 'react';
import { formatCurrency, isHexColor } from 'shared/utils';
import { Check, Pencil, Trash2, Loader2, ChevronDown, ChevronRight } from 'lucide-react';
import './table.component.scss';

interface Column<T> {
    key: keyof T;
    header: string;
    isCurrency?: boolean;
}

interface CellValueProps {
    value: any;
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
    subKey?: keyof T;
    subColumns?: { key: string; label: string }[];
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
    subKey,
    isLoading,
    subColumns
}: TableProps<T>) => {
    const [expandedRows, setExpandedRows] = useState<(string | number)[]>([]);

    const toggleRow = (id: string | number) => {
        setExpandedRows(prev =>
            prev.includes(id) ? prev.filter(r => r !== id) : [...prev, id]
        );
    };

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
                    {isLoading ? (
                        <tr>
                            <td colSpan={columns.length + 1} className="loading-cell">
                                <Loader2 className="icon-spin" size={24} />
                            </td>
                        </tr>
                    ) : data.length === 0 ? (
                        <tr>
                            <td colSpan={columns.length + 1} className="no-data">
                                No hay datos disponibles
                            </td>
                        </tr>
                    ) : (
                        data.map((row) => {
                            const subItems = subKey ? (row[subKey] as any[]) : null;
                            const isExpanded = expandedRows.includes(row.id);

                            return (
                                <Fragment key={row.id}>
                                    <tr key={row.id}>
                                        {columns.map((col, idx) => (
                                            <td
                                                key={col.key as string}
                                                className={`${idx === 0 && subItems && subItems.length > 0 && 'expand-td'}`}
                                            >
                                                {idx === 0 && subItems && subItems.length > 0 && (
                                                    <button
                                                        className="expand-btn"
                                                        onClick={() => toggleRow(row.id)}
                                                    >
                                                        {isExpanded ? (
                                                            <ChevronDown size={16} />
                                                        ) : (
                                                            <ChevronRight size={16} />
                                                        )}
                                                    </button>
                                                )}
                                                {col.isCurrency
                                                    ? formatCurrency(row[col.key] as any)
                                                    : String(row[col.key])}
                                            </td>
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

                                    {isExpanded && subItems && subItems.length > 0 && (
                                        <tr className="subitems" key={`sub-${row.id}`}>
                                            <td colSpan={columns.length + 1}>
                                                <table className="subitems__table">
                                                    <thead>
                                                        <tr>
                                                            {subColumns
                                                                ? subColumns.map((col) => (
                                                                    <th key={col.key}>{col.label}</th>
                                                                ))
                                                                : Object.keys(subItems[0]).map((key) => (
                                                                    <th key={key}>{key}</th>
                                                                ))}
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {subItems.map((item) => (
                                                            <tr key={item.id ?? JSON.stringify(item)}>
                                                                {subColumns
                                                                    ? subColumns.map((col) => {
                                                                        const keys = col.key.split('.');
                                                                        let value: any = item;
                                                                        for (const k of keys) {
                                                                            value = value?.[k];
                                                                        }
                                                                        return (
                                                                            <td key={col.key}>
                                                                                <CellValue value={String(value ?? '')} />
                                                                            </td>
                                                                        );
                                                                    })
                                                                    : Object.entries(item).map(([k, v]) => (
                                                                        <td key={k}>
                                                                            {typeof v === 'object'
                                                                                ? JSON.stringify(v)
                                                                                : String(v)}
                                                                        </td>
                                                                    ))}
                                                            </tr>
                                                        ))}
                                                    </tbody>
                                                </table>
                                            </td>
                                        </tr>
                                    )}
                                </Fragment>
                            );
                        })
                    )}
                </tbody>
            </table>
        </div>
    );
};

const CellValue: React.FC<CellValueProps> = ({ value }) => {
    if (typeof value === 'string') {
        const parts = value.split(',').map((p) => p.trim());
        if (parts.every((p) => isHexColor(p))) {
            return (
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, 20px)',
                        gap: '6px',
                        padding: '4px'
                    }}
                >
                    {parts.map((color, idx) => (
                        <span
                            key={idx}
                            title={color}
                            style={{
                                width: '20px',
                                height: '20px',
                                borderRadius: '6px',
                                backgroundColor: color,
                                border: '1px solid #aaa',
                                boxShadow: '0 1px 2px rgba(0,0,0,0.3)'
                            }}
                        ></span>
                    ))}
                </div>
            );
        }
    }
    return <span>{String(value)}</span>;
};
