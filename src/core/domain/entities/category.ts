export interface Category {
    id?: string;
    name: string;
    iconClass: string;
    className: string;
    path: string;
}

export interface CategoryOption {
    label: string;
    value: string;
}

export type CategoryUpdate = Partial<Omit<Category, 'id'>> & { id: string };