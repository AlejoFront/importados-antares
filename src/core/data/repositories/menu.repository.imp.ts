import { MenuGroup } from 'core/domain/entities';
import { MenuRepository } from 'core/domain/repositories';
import { MenuFirebaseDatasource } from 'core/data/datasources/remote/menu.firebase.datasource';

export class MenuRepositoryImpl implements MenuRepository {
    constructor(private remote: MenuFirebaseDatasource) {

    }
    getMenu(): Promise<MenuGroup[]> {
        return this.remote.getMenu();
    }
}