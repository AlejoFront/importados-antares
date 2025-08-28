import { CategoryOption } from './category.model';
export interface IProduct {
    id?: string;
    name: string;
    category: CategoryOption[];
    description: string;
    price: string;
    inventory: string;
    images: File[] | any[];
    colors: string[];
}
