import { MenuGroup, Category } from 'core/domain/entities';
import { MenuRepository } from 'core/domain/repositories';
import { db } from 'config/firebase';
import {
    collection,
    getDocs,
    getDoc,
    doc,
    addDoc,
    updateDoc,
    deleteDoc,
} from 'firebase/firestore';

export class MenuFirebaseDatasource implements MenuRepository {
    async getMenu(): Promise<MenuGroup[]> {
        const menuSnapshot = await getDocs(collection(db, "menu"));
        const menuData: MenuGroup[] = await Promise.all(
            menuSnapshot.docs.map(async (doc) => {
                const optionsSnapshot = await getDocs(
                    collection(db, `menu/${doc.id}/options`)
                );

                const options: Category[] = optionsSnapshot.docs.map((optionDoc) => ({
                    id: optionDoc.id,
                    ...(optionDoc.data() as Omit<Category, "id">),
                }));

                return {
                    id: doc.id,
                    ...(doc.data() as Omit<MenuGroup, "id" | "options">),
                    options,
                };
            })
        );

        return menuData;
    }

}