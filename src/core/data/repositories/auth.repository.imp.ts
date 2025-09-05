import { IUser } from 'core/domain/entities';
import { AuthRepository } from 'core/domain/repositories';
import { AuthFirebaseDatasource } from 'core/data/datasources/remote/auth.firebase.datasource';


export class AuthRepositoryImpl implements AuthRepository {
    constructor(private remote: AuthFirebaseDatasource) {

    }
    async getStateSession(): Promise<IUser | null> {
        return await this.remote.getStateSession();
    }
    async createSession(user: IUser): Promise<IUser> {
        return await this.remote.createSession(user);
    }
    async deleteSession(): Promise<string> {
        return await this.remote.deleteSession();
    }
}