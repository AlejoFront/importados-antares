import { Category, CategoryUpdate } from 'core/domain/entities';
import { CategoryRepository } from 'core/domain/repositories';
import { CategoryFirebaseDatasource } from 'core/data/datasources/remote/category.firebase.datasource';
import { CategoryLocalDatasource } from 'core/data/datasources/local/category.local.datasource';


export class CategoryRepositoryImpl implements CategoryRepository {
    constructor(
        private remote: CategoryFirebaseDatasource,
        private local?: CategoryLocalDatasource
    ) { }

    async getCategories(): Promise<Category[]> {
        try {
            const categories = await this.remote.getCategories();
            return categories;
        } catch (err) {
            if (this.local) return this.local.getCategories();
            throw err;
        }
    }
    async createCategory(category: Category): Promise<Category> {
        const newCategory = await this.remote.createCategory(category);
        if (this.local) await this.local.createCategory(newCategory);
        return newCategory;
    }

    async updateCategory(id: string, category: CategoryUpdate): Promise<Category> {
        const updated = await this.remote.updateCategory(id, category);
        if (this.local) await this.local.updateCategory(id, category);
        return updated;

    }
    async deleteCategory(id: string): Promise<string> {
        const deletedId = await this.remote.deleteCategory(id);
        if (this.local) await this.local.deleteCategory(id);
        return deletedId;
    }
}