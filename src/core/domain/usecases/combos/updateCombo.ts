import { Combo } from 'core/domain/entities';
import { ComboRepository } from 'core/domain/repositories/combo.repository';

export class UpdateCombo {
    constructor(private repository: ComboRepository) { }

    async execute(id: string, combo: Partial<Combo>): Promise<Combo> {
        return this.repository.updateCombo(id, combo);
    }
}