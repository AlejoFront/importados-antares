import { Category } from 'core/domain/entities';

export interface CategoryRepository {
    getCategories(): Promise<Category[]>;
    createCategory(category: Category): Promise<Category>;
    updateCategory(id: string, option: Partial<Category>): Promise<Category>;
    deleteCategory(id: string): Promise<string>;
}