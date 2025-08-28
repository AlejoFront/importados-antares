import { Category, CategoryUpdate } from 'core/domain/entities';
import { CategoryRepository } from 'core/domain/repositories';

export class UpdateCategory {
  constructor(private repository: CategoryRepository) { }

  async execute(data: CategoryUpdate): Promise<Category> {
    return this.repository.updateCategory(data.id, data);
  }
}