import { Product } from 'core/domain/entities';
import { ProductRepository } from 'core/domain/repositories';
import { db } from 'config/firebase';
import {
    collection,
    getDocs,
    addDoc,
    updateDoc,
    deleteDoc,
    doc,
} from 'firebase/firestore';

export class ProductFirebaseDatasource implements ProductRepository {

    private readonly collectionRef = collection(db, 'products');

    async getProducts(): Promise<Product[]> {
        const snapshot = await getDocs(this.collectionRef);
        return snapshot.docs.map((docSnap) => ({
            id: docSnap.id,
            ...docSnap.data(),
        })) as Product[];
    }

    async createProduct(product: Product): Promise<Product> {
        const docRef = await addDoc(this.collectionRef, product);
        return { ...product, id: docRef.id };
    }

    async updateProduct(id: string, option: Partial<Product>): Promise<Product> {
        const productRef = doc(db, 'products', id);
        await updateDoc(productRef, option);
        return { id, ...option } as Product;
    }

    async deleteProduct(id: string): Promise<string> {
        const productRef = doc(db, 'products', id);
        await deleteDoc(productRef);
        return id;
    }
}