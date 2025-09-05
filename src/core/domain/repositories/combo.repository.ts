import { Combo } from 'core/domain/entities';

export interface ComboRepository {
    getCombos(): Promise<Combo[]>;
    createCombo(combo: Combo): Promise<Combo>;
    updateCombo(id: string, combo: Partial<Combo>): Promise<Combo>;
    deleteCombo(id: string): Promise<string>;
}