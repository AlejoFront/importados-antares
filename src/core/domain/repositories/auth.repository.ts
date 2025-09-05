import { IUser } from 'core/domain/entities';

export interface AuthRepository {
    getStateSession(): Promise<IUser | null>;
    createSession(user: IUser): Promise<IUser>;
    deleteSession(): Promise<string>;
}