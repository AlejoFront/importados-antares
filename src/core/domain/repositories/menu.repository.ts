import { MenuGroup } from 'core/domain/entities';

export interface MenuRepository {
    getMenu(): Promise<MenuGroup[]>;
}