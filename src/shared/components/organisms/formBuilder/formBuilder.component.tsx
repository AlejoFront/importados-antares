import { useState, FormEvent, useEffect, lazy } from 'react';
import { HexColorPicker } from 'react-colorful';

import { MinusIcon, PlusIcon } from 'lucide-react';
import Select from 'react-select';
import { NumericFormat } from 'react-number-format';

import { selectCustomStyles } from 'shared/elements'
import 'react-quill/dist/quill.snow.css';
import './formBuilder.component.scss';
const ReactQuill = lazy(() => import('react-quill'));
type FieldType =
    | 'text'
    | 'number'
    | 'email'
    | 'password'
    | 'radio'
    | 'checkbox'
    | 'range'
    | 'color'
    | 'file'
    | 'select'
    | 'richtext'
    | 'array';

interface IField {
    name: string;
    label: string;
    type: FieldType;
    required?: boolean;
    placeholder?: string;
    options?: { label: string; value: string }[];
    multiple?: boolean;
    maskCurrency?: boolean;
    isMulti?: boolean;
    itemFields?: IField[];
}

interface IFormBuilderProps<T extends Record<string, any>> {
    fields: IField[];
    onSubmit: (data: T) => Promise<void>;
    className?: string;
    submitText?: string;
    initialData?: Partial<T>;
}

export const FormBuilder = <T extends Record<string, any>>({
    fields,
    onSubmit,
    className = "",
    submitText = "Enviar",
    initialData = {},
}: IFormBuilderProps<T>) => {
    const [formData, setFormData] = useState<Partial<T>>(initialData);
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const initialWithDefaults = fields.reduce((acc, field) => {
            const current = initialData[field.name as keyof T];
            if (field.type === "color" && field.multiple && !Array.isArray(current)) {
                acc[field.name as keyof T] = [] as any;
            } else {
                acc[field.name as keyof T] = current;
            }
            return acc;
        }, {} as Partial<T>);
        setFormData(initialWithDefaults);
    }, [initialData, fields]);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        const { name, value, type } = e.target;
        let newValue: any = value;

        if (type === "checkbox") newValue = (e.target as HTMLInputElement).checked;

        setFormData((prev) => ({ ...prev, [name]: newValue }));
    };

    const isFormValid = fields.every(
        (field) => !field.required || formData[field.name as keyof T]
    );

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        // Validación y setError solo aquí
        for (let field of fields) {
            if (field.required && !formData[field.name as keyof T]) {
                setError(`❌ Falta: ${field.label}`);
                setSuccess(null);
                return;
            }
        }

        try {
            setLoading(true);
            setSuccess(null);
            setError(null);
            await onSubmit(formData as T);
            setFormData({});
            setSuccess("✅ Se guardo con exito");
        } catch (err: any) {
            setError(err.message || "❌ Hubo un error al guardar");
        } finally {
            setLoading(false);
            setTimeout(() => {
                setSuccess(null);
                setError(null);
            }, 5000);
        }
    };

    return (
        <form
            autoComplete="off"
            className={`form-builder ${className}`}
            onSubmit={handleSubmit}
        >
            {fields.map((field) => (
                <div className="form-group" key={field.name}>
                    <label htmlFor={field.name}>
                        {field.label} {field.required && "*"}
                    </label>

                    {field.type === "select" && field.isMulti ? (
                        <Select
                            menuPortalTarget={document.body}
                            isMulti
                            styles={selectCustomStyles}
                            name={field.name}
                            options={field.options}
                            value={
                                (formData[field.name as keyof T] as { label: string; value: string }[]) || []
                            }
                            onChange={(selectedOptions) => {
                                const optionsArray = Array.isArray(selectedOptions)
                                    ? [...selectedOptions]
                                    : [];

                                setFormData((prev) => ({
                                    ...prev,
                                    [field.name]: optionsArray,
                                }));
                            }}
                            className="react-select-container"
                            classNamePrefix="react-select"
                        />
                    ) : field.type === "select" ? (
                        field.multiple ? (
                            <Select
                                menuPortalTarget={document.body}
                                isMulti
                                styles={selectCustomStyles}
                                name={field.name}
                                options={field.options}
                                value={field.options?.filter(opt =>
                                    (formData[field.name as keyof T] as string[] | undefined)?.includes(opt.value)
                                )}
                                onChange={(selectedOptions) => {
                                    const values = (selectedOptions as unknown as { value: string }[]).map(opt => opt.value);
                                    setFormData((prev) => ({ ...prev, [field.name]: values }));
                                }}
                            />
                        ) : (
                            <Select
                                menuPortalTarget={document.body}
                                name={field.name}
                                options={field.options}
                                value={field.options?.find(opt =>
                                    opt.value === (formData[field.name as keyof T] as string)
                                )}
                                onChange={(selectedOption) => {
                                    setFormData((prev) => ({ ...prev, [field.name]: (selectedOption as any).value }));
                                }}
                            />
                        )
                    ) : field.type === "radio" ? (
                        <div className="radio-group">
                            {field.options?.map((opt) => (
                                <label key={opt.value}>
                                    <input
                                        type="radio"
                                        name={field.name}
                                        value={opt.value}
                                        checked={formData[field.name as keyof T] === opt.value}
                                        onChange={handleChange}
                                    />
                                    {opt.label}
                                </label>
                            ))}
                        </div>
                    ) : field.type === 'richtext' ? (
                        <ReactQuill
                            theme="snow"
                            value={(formData[field.name as keyof T] as string) || ""}
                            onChange={(content) =>
                                setFormData((prev) => ({ ...prev, [field.name]: content }))
                            }
                            tabIndex={0}
                        />
                    ) : field.type === "color" && field.multiple ? (
                        <>
                            {(formData[field.name as keyof T] as string[] | undefined)?.map((color, index) => (
                                <div key={index} style={{ display: 'flex', alignItems: 'center', marginBottom: 8 }}>
                                    <HexColorPicker
                                        color={color}
                                        onChange={(newColor) => {
                                            const updatedColors = [...(formData[field.name as keyof T] as string[])];
                                            updatedColors[index] = newColor;
                                            setFormData((prev) => ({ ...prev, [field.name]: updatedColors }));
                                        }}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => {
                                            const updatedColors = [...(formData[field.name as keyof T] as string[])];
                                            updatedColors.splice(index, 1);
                                            setFormData((prev) => ({ ...prev, [field.name]: updatedColors }));
                                        }}
                                        style={{ marginLeft: 10 }}
                                        className='color-btn remove'
                                    >
                                        <MinusIcon size={16} />
                                    </button>
                                </div>
                            ))}
                            <button
                                type="button"
                                onClick={() => {
                                    const currentColors = (formData[field.name as keyof T] as string[]) || [];
                                    setFormData((prev) => ({
                                        ...prev,
                                        [field.name]: [...currentColors, '#000000'],
                                    }));
                                }}
                                className='color-btn add'
                            >
                                <PlusIcon size={16} /> Agregar color
                            </button>
                        </>
                    ) : field.type === 'file' ?
                        (
                            <>
                                <input
                                    type={field.type}
                                    id={field.name}
                                    name={field.name}
                                    placeholder={field.placeholder}
                                    multiple={field.type === "file" ? field.multiple : undefined}
                                    onChange={(e) => {
                                        const files = (e.target as HTMLInputElement).files;
                                        const newValue = field.multiple ? Array.from(files || []) : files?.[0] || null;
                                        setFormData((prev) => ({ ...prev, [field.name]: newValue }));
                                    }}
                                    value={
                                        field.type === "file"
                                            ? undefined
                                            : (formData[field.name as keyof T] as any) || ""
                                    }
                                />

                                {field.type === "file" && field.multiple &&
                                    Array.isArray(formData[field.name as keyof T]) && (

                                        <div className="preview-images">
                                            {(formData[field.name as keyof T] as (File | string)[]).map((file, idx) => {
                                                let src: string;
                                                if (file instanceof File) {
                                                    src = URL.createObjectURL(file);
                                                } else if (typeof file === "string" && !file.startsWith("http") && !file.startsWith("data:")) {
                                                    src = `data:image/png;base64,${file}`;
                                                }
                                                else {
                                                    src = file;
                                                }

                                                return (
                                                    <img
                                                        key={idx}
                                                        src={src}
                                                        alt={`preview-${idx}`}
                                                        style={{ width: 100, margin: 5, objectFit: "cover" }}
                                                    />
                                                );
                                            })}
                                        </div>
                                    )}
                            </>
                        ) : field.type === "number" && field.maskCurrency ? (
                            <NumericFormat
                                id={field.name}
                                name={field.name}
                                thousandSeparator="."
                                decimalSeparator=","
                                allowNegative={false}
                                prefix="$ "
                                value={formData[field.name as keyof T] as string | number || ""}
                                onValueChange={(values) => {
                                    setFormData((prev) => ({
                                        ...prev,
                                        [field.name]: values.value,
                                    }));
                                }}
                                placeholder={field.placeholder}
                                className="masked-input"
                            />
                        ) : field.type === 'array' ? (
                            <div className="array-field">
                                {(formData[field.name] as any[] || []).map((item, index) => (
                                    <div key={index} className="array-item">
                                        {field.itemFields?.map((subField) => (
                                            <div className="form-group" key={subField.name}>
                                                <label>
                                                    {subField.label}
                                                </label>
                                                {subField.type === "select" ? (
                                                    <Select
                                                        menuPortalTarget={document.body}
                                                        styles={selectCustomStyles}
                                                        name={subField.name}
                                                        options={subField.options}
                                                        placeholder={subField.placeholder}
                                                        value={subField.options?.find(opt => opt.value === item[subField.name])}
                                                        onChange={(selectedOption) => {
                                                            const updated = [...(formData[field.name] as any[])];
                                                            updated[index] = {
                                                                ...updated[index],
                                                                [subField.name]: (selectedOption as any).value
                                                            };
                                                            setFormData(prev => ({ ...prev, [field.name]: updated }));
                                                        }}
                                                    />
                                                ) : (
                                                    <input
                                                        type={subField.type}
                                                        value={item[subField.name] || ""}
                                                        placeholder={subField.placeholder}
                                                        onChange={(e) => {
                                                            const updated = [...(formData[field.name] as any[])];
                                                            updated[index] = {
                                                                ...updated[index],
                                                                [subField.name]: e.target.value
                                                            };
                                                            setFormData(prev => ({ ...prev, [field.name]: updated }));
                                                        }}
                                                    />
                                                )}
                                            </div>
                                        ))}

                                        <button
                                            type="button"
                                            className="array-btn remove"
                                            onClick={() => {
                                                const updated = [...(formData[field.name] as any[])];
                                                updated.splice(index, 1);
                                                setFormData(prev => ({ ...prev, [field.name]: updated }));
                                            }}
                                        >
                                            <MinusIcon size={16} />
                                        </button>
                                    </div>
                                ))}

                                <button
                                    type="button"
                                    className="array-btn add"
                                    onClick={() => {
                                        const current = (formData[field.name] as any[]) || [];
                                        setFormData(prev => ({
                                            ...prev,
                                            [field.name]: [...current, {}]
                                        }));
                                    }}
                                >
                                    <PlusIcon size={16} /> {field.label}
                                </button>
                            </div>
                        ) : (
                            <input
                                type={field.type}
                                id={field.name}
                                name={field.name}
                                placeholder={field.placeholder}
                                onChange={handleChange}
                                value={(formData[field.name as keyof T] as any) || ""}
                            />
                        )}
                </div>
            ))}

            <button type="submit" className="btn-submit" disabled={loading || !isFormValid}>
                {loading ? "Cargando..." : submitText}
            </button>

            {success && <p className="success-message">{success}</p>}
            {error && <p className="error-message">{error}</p>}
        </form>
    );
};
