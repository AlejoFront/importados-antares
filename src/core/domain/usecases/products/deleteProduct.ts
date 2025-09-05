import { ProductRepository } from 'core/domain/repositories/product.repository';

export class DeleteProduct {
    constructor(private repository: ProductRepository) { }

    async execute(id: string): Promise<string> {
        return this.repository.deleteProduct(id);
    }
}