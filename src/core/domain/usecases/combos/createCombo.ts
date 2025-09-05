import { Combo } from 'core/domain/entities';
import { ComboRepository } from 'core/domain/repositories/combo.repository';

export class CreateCombo {
    constructor(private repository: ComboRepository) { }

    async execute(product: Combo): Promise<Combo> {
        return this.repository.createCombo(product);
    }
}