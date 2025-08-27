import { doc, collection, getDocs, addDoc, setDoc, updateDoc, deleteDoc } from 'firebase/firestore';
import { ICategory, IMenuGroup } from 'shared/db/model';
import { db } from 'config';

const menuId = 'cuZEO5B47BU1em5UOz6o';

export const getMenu = async (): Promise<IMenuGroup[]> => {
    const menuSnapshot = await getDocs(collection(db, "menu"));

    const menuData: IMenuGroup[] = await Promise.all(
        menuSnapshot.docs.map(async (doc) => {
            const optionsSnapshot = await getDocs(
                collection(db, `menu/${doc.id}/options`)
            );

            const options: ICategory[] = optionsSnapshot.docs.map((optionDoc) => ({
                id: optionDoc.id,
                ...(optionDoc.data() as Omit<ICategory, "id">),
            }));

            return {
                id: doc.id,
                ...(doc.data() as Omit<IMenuGroup, "id" | "options">),
                options,
            };
        })
    );
    return menuData;
};

export const getCategories = async (): Promise<ICategory[]> => {
    const snapshot = await getDocs(collection(db, 'categories'));

    const categories: ICategory[] = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...(doc.data() as Omit<ICategory, "id">),
    }));

    return categories;
};

export const addNewCategory = async (option: ICategory) => {

    const newCategoryRef = doc(collection(db, 'categories'));
    const newId = newCategoryRef.id;
    await setDoc(newCategoryRef, option);
    const optionRef = doc(db, `menu/${menuId}/options/${newId}`);
    await setDoc(optionRef, option);
    return {
        id: newId,
        ...option
    }
}

export const updateCategoryById = async (id: string, option: Partial<ICategory>) => {
    const categoryRef = doc(db, "categories", id);
    const optionRef = doc(db, `menu/${menuId}/options/${id}`);

    await updateDoc(categoryRef, option);
    await updateDoc(optionRef, option);

    return {
        id,
        ...option,
    };
};

export const deleteCategoryById = async (id: string) => {
    const categoryRef = doc(db, "categories", id);
    const optionRef = doc(db, `menu/${menuId}/options/${id}`);
    await deleteDoc(categoryRef);
    await deleteDoc(optionRef);

    return id;
};