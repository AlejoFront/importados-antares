import { CategoryOption } from './category';
export interface Product extends Images {
    id?: string;
    name: string;
    category: CategoryOption[];
    description: string;
    price: string;
    inventory: string;
    colors: string[];
}

export interface Images {
    principal: File | any,
    secundary: File | any,
    gallery: File[] | any[]
}

export type ProductUpdate = Partial<Omit<Product, 'id'>> & { id: string };