import { MenuGroup, Category } from 'core/domain/entities';

export const buildMenuByAuthenticated = (
    menuGroup: MenuGroup[],
    isAuthenticated: boolean): Category[] => {
    if (!menuGroup || menuGroup.length === 0) return [];
    const group = menuGroup.find((m) => m.name === (isAuthenticated ? 'private' : 'public'));
    return group ? group.options : []
}
