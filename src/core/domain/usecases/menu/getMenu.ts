import { MenuGroup } from 'core/domain/entities';
import { MenuRepository } from 'core/domain/repositories';

export class GetMenu {
    constructor(private repository: MenuRepository) { }

    async execute(): Promise<MenuGroup[]> {
        return this.repository.getMenu();
    }
}