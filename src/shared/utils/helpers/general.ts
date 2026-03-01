
export function clearData<T>(data: T) {
    let payload: T = {} as T;
    for (const key in data) {
        if (data[key] !== '') {
            payload[key] = data[key]
        }
    }
    return payload;
}

export function isHexColor(str: string): boolean {
    return /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(str.trim());
}

export const formatCurrency = (value: number | string, locale = "es-CO", currency = "COP") => {
    const number = typeof value === "string" ? parseFloat(value) : value;
    if (isNaN(number)) return "$0";
    return new Intl.NumberFormat(locale, {
        style: "currency",
        currency,
        minimumFractionDigits: 0
    }).format(number);
};


export const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => {
            const base64 = (reader.result as string).split(",")[1];
            resolve(base64);
        };
        reader.onerror = (error) => reject(error);
    });
};
