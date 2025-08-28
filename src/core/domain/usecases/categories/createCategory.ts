import { Category } from 'core/domain/entities';
import { CategoryRepository } from 'core/domain/repositories';

export class CreateCategory {
    constructor(private repository: CategoryRepository) { }
    async execute(category: Category): Promise<Category> {
        return this.repository.createCategory(category);
    }
}