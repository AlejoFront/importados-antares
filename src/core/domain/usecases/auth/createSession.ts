import { IUser } from 'core/domain/entities';
import { AuthRepository } from 'core/domain/repositories/auth.repository';

export class CreateSession {
    constructor(private repository: AuthRepository) { }

    async execute(product: IUser): Promise<IUser> {
        return this.repository.createSession(product);
    }
}