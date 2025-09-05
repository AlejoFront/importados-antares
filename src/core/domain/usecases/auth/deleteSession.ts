import { AuthRepository } from 'core/domain/repositories/auth.repository';

export class DeleteSession {
    constructor(private repository: AuthRepository) { }

    async execute(): Promise<string> {
        return this.repository.deleteSession();
    }
}