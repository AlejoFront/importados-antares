import { IMenuGroup, ICategory } from 'shared/db/model'

export const buildMenuByAuthenticated = (
    menuGroup: IMenuGroup[],
    isAuthenticated: boolean): ICategory[] => {
    if (!menuGroup || menuGroup.length === 0) return [];
    const group = menuGroup.find((m) => m.name === (isAuthenticated ? 'private' : 'public'));
    return group ? group.options : []
}
