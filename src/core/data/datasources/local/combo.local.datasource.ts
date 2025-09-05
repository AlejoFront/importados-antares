import { Combo } from 'core/domain/entities';
import { ComboRepository } from 'core/domain/repositories'


export class ComboLocalDataSource implements ComboRepository {

    private combos: Combo[] = [];

    async getCombos(): Promise<Combo[]> {
        return this.combos;
    }

    async createCombo(combo: Combo): Promise<Combo> {
        const newProduct = { ...combo, id: combo.id ?? new Date().getTime().toString() };
        this.combos.push(newProduct);
        return newProduct;
    }

    async updateCombo(id: string, combo: Partial<Combo>): Promise<Combo> {
        const index = this.combos.findIndex(c => c.id === combo.id);
        if (index !== -1) throw new Error('Combo not found');

        this.combos[index] = { ...this.combos[index], ...combo };
        return this.combos[index]
    }

    async deleteCombo(id: string): Promise<string> {
        this.combos = this.combos.filter(c => c.id !== id);
        return id;
    }
}
