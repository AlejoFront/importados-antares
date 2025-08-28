export interface ICategory {
    id?: string;
    name: string;
    iconClass: string;
    className: string;
    path: string;
}

export interface IMenuGroup {
    id: string;
    name: "private" | "public";
    options: ICategory[];
}

export interface CategoryOption {
    label: string;
    value: string;
}