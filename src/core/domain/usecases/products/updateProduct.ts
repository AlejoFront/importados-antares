import { Product } from 'core/domain/entities';
import { ProductRepository } from 'core/domain/repositories/product.repository';

export class UpdateProduct {
    constructor(private repository: ProductRepository) { }

    async execute(id: string, option: Partial<Product>): Promise<Product> {
        return this.repository.updateProduct(id, option);
    }
}