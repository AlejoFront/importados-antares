import { Product } from 'core/domain/entities';
import { ProductRepository } from 'core/domain/repositories/product.repository';

export class CreateProduct {
    constructor(private repository: ProductRepository) { }

    async execute(product: Product): Promise<Product> {
        return this.repository.createProduct(product);
    }
}