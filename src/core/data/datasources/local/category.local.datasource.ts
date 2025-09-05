import { Category } from 'core/domain/entities';
import { CategoryRepository } from 'core/domain/repositories'


export class CategoryLocalDatasource implements CategoryRepository {
    private products: Category[] = [];

    async getCategories(): Promise<Category[]> {
        return this.products;
    }

    async createCategory(product: Category): Promise<Category> {
        const newCategory = { ...product, id: product.id ?? new Date().getTime().toString() };
        this.products.push(newCategory);
        return newCategory;
    }

    async updateCategory(id: string, option: Partial<Category>): Promise<Category> {
        const index = this.products.findIndex(p => p.id === id);
        if (index === -1) throw new Error('Category not found');

        this.products[index] = { ...this.products[index], ...option };
        return this.products[index];
    }

    async deleteCategory(id: string): Promise<string> {
        this.products = this.products.filter(p => p.id !== id);
        return id;
    }
}