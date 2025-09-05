import { Product, Images } from './product';
export interface Combo {
    id?: string;
    name: string;
    products: ComboProduct[];
    images: Images;
    totalPrice: string;
    description?: string;
}

export interface ComboProduct {
    product: Product;
    quantity: number;
}

export type ComboUpdate = Partial<Omit<Combo, 'id'>> & { id: string };

export interface ComboRawProduct {
    id: string;
    quantity: string | number;
}

export type ComboInput = Omit<Combo, 'products'> & {
    products: (ComboRawProduct | ComboProduct)[];
};