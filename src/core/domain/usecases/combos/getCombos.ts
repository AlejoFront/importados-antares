import { Combo } from 'core/domain/entities';
import { ComboRepository } from 'core/domain/repositories/combo.repository';

export class GetCombos {
    constructor(private repository: ComboRepository) { }

    async execute(): Promise<Combo[]> {
        return this.repository.getCombos();
    }
}