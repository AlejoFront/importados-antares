import { Category, CategoryUpdate } from 'core/domain/entities';
import { CategoryRepository } from 'core/domain/repositories';
import { CategoryFirebaseDatasource } from 'core/data/datasources/remote/category.firebase.datasource';

export class CategoryRepositoryImpl implements CategoryRepository {
    constructor(private datasource: CategoryFirebaseDatasource) { }

    async getCategories(): Promise<Category[]> {
        return this.datasource.getCategories();
    }
    async createCategory(category: Category): Promise<Category> {
        return this.datasource.createCategory(category);
    }

    async updateCategory(id: string, option: CategoryUpdate): Promise<Category> {
        return this.datasource.updateCategory(id, option);
    }
    async deleteCategory(id: string): Promise<string> {
        return this.datasource.deleteCategory(id);
    }
}