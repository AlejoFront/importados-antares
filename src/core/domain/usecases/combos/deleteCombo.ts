import { ComboRepository } from 'core/domain/repositories/combo.repository';

export class DeleteCombo {
    constructor(private repository: ComboRepository) { }

    async execute(id: string): Promise<string> {
        return this.repository.deleteCombo(id);
    }
}