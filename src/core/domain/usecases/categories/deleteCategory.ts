import { CategoryRepository } from 'core/domain/repositories';

export class DeleteCategory {
    constructor(private repository: CategoryRepository) { }

    async execute(id: string): Promise<string> {
        return this.repository.deleteCategory(id);
    }
}