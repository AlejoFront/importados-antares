import { doc, collection, getDocs, addDoc, setDoc, updateDoc, deleteDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage'
import { IProduct } from 'shared/db/model';
import { db, storage } from 'config';


export const addNewProduct = async (product: IProduct) => {
    const newProductRef = doc(collection(db, 'products'));
    const newProductId = newProductRef.id;
    const uploadedImageUrls: string[] = [];
    for (const file of product.images) {
        if (!(file instanceof File)) continue;
        const storageRef = ref(storage, `products/${newProductId}/${file.name}`);
        const snapshot = await uploadBytes(storageRef, file);
        const url = await getDownloadURL(snapshot.ref);
        uploadedImageUrls.push(url);
    }

    const productDataToSave = {
        name: product.name,
        description: product.description,
        price: Number(product.price),
        inventory: Number(product.inventory),
        category: product.category.map(cat => cat.value),
        combos: [],
        colors: product.colors,
        images: uploadedImageUrls,
        createdAt: new Date().toISOString()
    };
    await setDoc(newProductRef, productDataToSave);

    return {
        id: newProductId,
        ...productDataToSave
    }
}



//! OLD
const menuId = 'cuZEO5B47BU1em5UOz6o';

// export const getMenu = async (): Promise<IMenuGroup[]> => {
//     const menuSnapshot = await getDocs(collection(db, "menu"));

//     const menuData: IMenuGroup[] = await Promise.all(
//         menuSnapshot.docs.map(async (doc) => {
//             const optionsSnapshot = await getDocs(
//                 collection(db, `menu/${doc.id}/options`)
//             );

//             const options: ICategory[] = optionsSnapshot.docs.map((optionDoc) => ({
//                 id: optionDoc.id,
//                 ...(optionDoc.data() as Omit<ICategory, "id">),
//             }));

//             return {
//                 id: doc.id,
//                 ...(doc.data() as Omit<IMenuGroup, "id" | "options">),
//                 options,
//             };
//         })
//     );
//     return menuData;
// };

export const getProducts = async (): Promise<IProduct[]> => {
    const snapshot = await getDocs(collection(db, 'categories'));

    const categories: IProduct[] = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...(doc.data() as Omit<IProduct, "id">),
    }));

    return categories;
};



export const updateProductById = async (id: string, option: Partial<IProduct>) => {
    const categoryRef = doc(db, "categories", id);
    const optionRef = doc(db, `menu/${menuId}/options/${id}`);

    await updateDoc(categoryRef, option);
    await updateDoc(optionRef, option);

    return {
        id,
        ...option,
    };
};

export const deleteProductById = async (id: string) => {
    const categoryRef = doc(db, "categories", id);
    const optionRef = doc(db, `menu/${menuId}/options/${id}`);
    await deleteDoc(categoryRef);
    await deleteDoc(optionRef);

    return id;
};