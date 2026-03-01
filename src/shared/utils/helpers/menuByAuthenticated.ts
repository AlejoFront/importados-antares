import { MenuGroup, Category } from 'core/domain/entities';

export const buildMenuByAuthenticated = (
    menuGroup: MenuGroup[],
    isAuthenticated: boolean): Category[] => {
    if (!menuGroup || menuGroup.length === 0) return [];
    const group = menuGroup.find((m) => m.name === (isAuthenticated ? 'private' : 'public'));
    if (!group) return [];

    return group.options.map(option => {
        let url = '#';
        let target = '_self';
        switch (option.name.toLowerCase()) {
            case 'instagram':
                url = "https://www.instagram.com/importadosantares?igsh=MWt5cW1xNXhvMGcyNg==";
                target = "_blank";
                break;
            case 'facebook':
                url = "https://www.facebook.com/share/1CMeXzbH8Q/";
                target = "_blank";
                break;
            case "tik-tok":
                url = "https://www.tiktok.com/@importadosantares?_r=1&_t=ZS-948eaZmveho";
                target = "_blank";
                break;
            case 'whatssap':
                url = "https://wa.me/573046587690?text=Hola , estoy interesado en obtener más información.";
                target = "_blank";
                break;
            default:
                break;
        }
        return {
            ...option,
            url,
            target
        }
    })
}
