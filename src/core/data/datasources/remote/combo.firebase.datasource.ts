import { Combo } from 'core/domain/entities';
import { ComboRepository } from 'core/domain/repositories';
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

export class ComboFirebaseDatasource implements ComboRepository {
    private readonly collectionRef = collection(db, 'combos');

    async getCombos(): Promise<Combo[]> {
        const snapshot = await getDocs(this.collectionRef);
        const combos: Combo[] = [];
        for (const docSnap of snapshot.docs) {
            const comboData = docSnap.data() as Combo;
            const enrichedProducts = await Promise.all(
                (comboData.products || []).map(async (p: any) => {
                    const productRef = doc(db, 'products', p.id);
                    const productSnap = await getDoc(productRef);

                    if (productSnap.exists()) {
                        return {
                            ...p,
                            product: {
                                id: productSnap.id,
                                ...productSnap.data(),
                            },
                        };
                    } else {
                        return p;
                    }
                })
            );
            combos.push({
                id: docSnap.id,
                ...comboData,
                products: enrichedProducts,
            });
        }
        return combos;
    }


    async createCombo(combo: Combo): Promise<Combo> {
        const docRef = await addDoc(this.collectionRef, combo);
        return { ...combo, id: docRef.id };
    }

    async updateCombo(id: string, combo: Partial<Combo>): Promise<Combo> {
        const productRef = doc(db, 'combos', id);
        await updateDoc(productRef, combo);
        return { id, ...combo } as Combo;
    }

    async deleteCombo(id: string): Promise<string> {
        const productRef = doc(db, 'combos', id);
        await deleteDoc(productRef);
        return id;
    }
}
