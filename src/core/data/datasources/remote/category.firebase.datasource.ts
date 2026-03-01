import { Category } from 'core/domain/entities';
import { CategoryRepository } from 'core/domain/repositories';
import { db } from 'config/firebase';
import {
    collection,
    doc,
    getDoc,
    getDocs,
    setDoc,
    updateDoc,
    deleteDoc
} from 'firebase/firestore';

export class CategoryFirebaseDatasource implements CategoryRepository {
    private collectionRef = collection(db, 'categories');

    async getCategories(): Promise<Category[]> {
        const snapshot = await getDocs(this.collectionRef);
        return snapshot.docs.map((doc) => ({
            id: doc.id,
            ...(doc.data() as Omit<Category, "id">),
        }));
    }
    async createCategory(category: Category): Promise<Category> {
        const newCategoryRef = doc(this.collectionRef);
        const newId = newCategoryRef.id;
        await setDoc(newCategoryRef, category);

        return {
            id: newId,
            ...category,
        };
    }

    async updateCategory(id: string, option: Partial<Category>): Promise<Category> {
        const categoryRef = doc(db, "categories", id);

        await updateDoc(categoryRef, option);
        const snap = await getDoc(categoryRef);
        return { id, ...(snap.data() as Omit<Category, "id">) };
    }

    async deleteCategory(id: string): Promise<string> {
        const categoryRef = doc(db, "categories", id);

        await deleteDoc(categoryRef);

        return id;
    }

}