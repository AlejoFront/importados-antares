import { getFirestore, collection, doc, getDoc, getDocs, setDoc, addDoc, updateDoc, deleteDoc } from "firebase/firestore";
import { Category } from 'core/domain/entities';
import { db } from 'config/firebase'

export class CategoryFirebaseDatasource {
    private menuId = 'cuZEO5B47BU1em5UOz6o';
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

        const optionRef = doc(db, `menu/${this.menuId}/options/${newId}`);
        await setDoc(optionRef, category);

        return {
            id: newId,
            ...category,
        };
    }

    async updateCategory(id: string, option: Partial<Category>): Promise<Category> {
        const categoryRef = doc(db, "categories", id);
        const optionRef = doc(db, `menu/${this.menuId}/options/${id}`);

        await updateDoc(categoryRef, option);
        await updateDoc(optionRef, option);
        const snap = await getDoc(categoryRef);
        return { id, ...(snap.data() as Omit<Category, "id">) };
    }

    async deleteCategory(id: string): Promise<string> {
        const categoryRef = doc(db, "categories", id);
        const optionRef = doc(db, `menu/${this.menuId}/options/${id}`);

        await deleteDoc(categoryRef);
        await deleteDoc(optionRef);

        return id;
    }

}