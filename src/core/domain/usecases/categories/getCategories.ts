import { Category } from 'core/domain/entities';
import { CategoryRepository } from 'core/domain/repositories';

export class GetCategories {
    constructor(private repository: CategoryRepository) { }
    async execute(): Promise<Category[]> {
        return this.repository.getCategories();
    }
}