import { CategoryOption } from './category';
export interface Product {
    id?: string;
    name: string;
    category: CategoryOption[];
    description: string;
    price: string;
    inventory: string;
    images: Images;
    colors: string[];
}

export interface Images {
    principal: File | any,
    secundary: File | any,
    galery: File[] | any[]
}

export type ProductUpdate = Partial<Omit<Product, 'id'>> & { id: string };