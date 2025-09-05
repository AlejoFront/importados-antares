import { IUser } from 'core/domain/entities';
import { AuthRepository } from 'core/domain/repositories/auth.repository';

export class GetStateSession {
    constructor(private repository: AuthRepository) { }

    async execute(): Promise<IUser | null> {
        return this.repository.getStateSession();
    }
}