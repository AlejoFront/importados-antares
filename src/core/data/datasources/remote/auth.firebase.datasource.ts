import { onAuthStateChanged, User as FirebaseUser, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { IAuth, IUser } from 'core/domain/entities';
import { AuthRepository } from 'core/domain/repositories';
import { db } from 'config/firebase';
import { auth } from 'config';

export class AuthFirebaseDatasource implements AuthRepository {
    constructor() {

    }
    getStateSession(): Promise<IUser | null> {
        return new Promise((resolve, reject) => {
            try {
                const unsubscribe = onAuthStateChanged(auth, async (user: FirebaseUser | null) => {
                    if (user) {
                        const data: IUser = {
                            email: user.email ?? '',
                        };
                        unsubscribe();
                        return resolve(data);
                    }
                    resolve(null);
                    unsubscribe();
                });
            } catch (error) {
                reject(error);
            }
        })
    }
    async createSession(data: IUser): Promise<IUser> {
        try {
            const useCredential = await signInWithEmailAndPassword(
                auth, data.email, data.password!
            )
            const user = useCredential.user;

            return {
                email: user.email || ''
            }
        } catch (error) {
            let message = "Error: Credentiales invalidas";
            throw new Error(message)
        }
    };
    async deleteSession(): Promise<string> {
        try {
            await signOut(auth);
            return 'Sesión cerrada correctamente';
        } catch (error) {
            throw new Error('Error al cerrar sesión');
        }
    }
}