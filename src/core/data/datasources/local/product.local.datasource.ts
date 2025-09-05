import { Product } from 'core/domain/entities';
import { ProductRepository } from 'core/domain/repositories'


export class ProductLocalDatasource implements ProductRepository {
    private products: Product[] = [];

    async getProducts(): Promise<Product[]> {
        return this.products;
    }

    async createProduct(product: Product): Promise<Product> {
        const newProduct = { ...product, id: product.id ?? new Date().getTime().toString() };
        this.products.push(newProduct);
        return newProduct;
    }

    async updateProduct(id: string, option: Partial<Product>): Promise<Product> {
        const index = this.products.findIndex(p => p.id === id);
        if (index === -1) throw new Error('Product not found');

        this.products[index] = { ...this.products[index], ...option };
        return this.products[index];
    }

    async deleteProduct(id: string): Promise<string> {
        this.products = this.products.filter(p => p.id !== id);
        return id;
    }
}