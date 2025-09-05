import { Product } from 'core/domain/entities';
import { ProductRepository } from 'core/domain/repositories/product.repository';

export class GetProducts {
    constructor(private repository: ProductRepository) { }

    async execute(): Promise<Product[]> {
        return this.repository.getProducts();
    }
}