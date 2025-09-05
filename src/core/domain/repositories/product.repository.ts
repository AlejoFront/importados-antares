import { Product } from 'core/domain/entities';

export interface ProductRepository {
    getProducts(): Promise<Product[]>;
    createProduct(product: Product): Promise<Product>;
    updateProduct(id: string, option: Partial<Product>): Promise<Product>;
    deleteProduct(id: string): Promise<string>;
}