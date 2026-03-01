import { Product } from 'core/domain/entities';
import { ProductRepository } from 'core/domain/repositories/product.repository';
import { ProductFirebaseDatasource } from 'core/data/datasources/remote/product.firebase.datasource';
import { ProductLocalDatasource } from 'core/data/datasources/local/product.local.datasource';

export class ProductRepositoryImpl implements ProductRepository {
    constructor(
        private remote: ProductFirebaseDatasource,
        private local?: ProductLocalDatasource
    ) { }


    async getProducts(): Promise<Product[]> {
        try {
            const products = await this.remote.getProducts();
            return products;
        } catch (err) {
            if (this.local) return this.local.getProducts();
            throw err;
        }
    }

    async createProduct(product: Product): Promise<Product> {
        const newProduct = await this.remote.createProduct(product);
        if (this.local) await this.local.createProduct(newProduct);
        return newProduct;
    }

    async updateProduct(id: string, option: Partial<Product>): Promise<Product> {
        const updated = await this.remote.updateProduct(id, option);
        if (this.local) await this.local.updateProduct(id, option);
        return updated;
    }

    async deleteProduct(id: string): Promise<string> {
        const deletedId = await this.remote.deleteProduct(id);
        if (this.local) await this.local.deleteProduct(id);
        return deletedId;
    }
}