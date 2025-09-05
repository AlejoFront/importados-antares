import { Combo } from 'core/domain/entities';
import { ComboRepository } from 'core/domain/repositories/combo.repository';
import { ComboLocalDataSource } from 'core/data/datasources/local/combo.local.datasource';
import { ComboFirebaseDatasource } from 'core/data/datasources/remote/combo.firebase.datasource';

export class ComboRepositoryImpl implements ComboRepository {
    constructor(
        private remote: ComboFirebaseDatasource,
        private local?: ComboLocalDataSource,
    ) { }

    async getCombos(): Promise<Combo[]> {
        return this.remote.getCombos();
    }


    async createCombo(combo: Combo): Promise<Combo> {
        const newCombo = await this.remote.createCombo(combo);
        if (this.local) await this.local.createCombo(newCombo);
        return newCombo;
    }

    async updateCombo(id: string, combo: Partial<Combo>): Promise<Combo> {
        const updated = await this.remote.updateCombo(id, combo);
        if (this.local) await this.local.updateCombo(id, combo);
        return updated;
    }

    async deleteCombo(id: string): Promise<string> {
        const deletedId = await this.remote.deleteCombo(id);
        if (this.local) await this.local.deleteCombo(id);
        return deletedId;
    }
}
