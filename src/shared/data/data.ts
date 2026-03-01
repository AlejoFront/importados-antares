import dimetac from 'shared/assets/img/dimetac.png';
import { Alamo, Mango_biche, Italiano, DonaM, Start } from 'shared/assets/img';

const getWhatsAppLink = (alliance: string) => {
    const alliances: Record<string, { phone: string; message: string }> = {
        Dimetac: { phone: '3004627669', message: 'Hola, estoy interesado en Dimetac' },
        Strar: { phone: '3013702296', message: 'Hola, quiero más información sobre Strar' },
        Spriteko: { phone: '3012448899', message: 'Hola, información sobre Spriteko por favor' },
    };

    const data = alliances[alliance];
    if (!data) throw new Error(`No existe la alianza: ${alliance}`);

    return `https://wa.me/57${data.phone}?text=${encodeURIComponent(data.message)}`;
};

export const clients = [
    { img: Mango_biche, name: 'Manguito Biche', address: '' },
    { img: Alamo, name: 'Alamo', address: '' },
    { img: DonaM, name: 'Doña M', address: '' },
    { img: Italiano, name: 'Italiano', address: '' }
];

export const alliances = [
    {
        name: 'Dimetac',
        slogan: 'Mobiliario & pintura electrostática',
        description: 'fabricantes de todo tipo de mobiliario metálico.',
        image: dimetac,
        socials: {
            facebook: 'https://www.facebook.com/share/1FVBSdyhQw/',
            instagram: 'https://www.instagram.com/dimetacpintura/',
            whatssap: getWhatsAppLink('Dimetac'),
        },
    },
    {
        name: 'Strar',
        slogan: 'Soluciones Metalicas',
        description: 'Empresa especializada en soluciones innovadoras de mobiliario y pintura electrostática para la industria.',
        image: Start,
        socials: {
            facebook: 'https://www.facebook.com/strarsolucionesmetalicas/?locale=es_LA',
            instagram: 'https://www.instagram.com/strarsolucionesmetalicas/',
            whatssap: getWhatsAppLink('Strar'),
        },
    },
    {
        name: 'Spriteko',
        slogan: 'Mobiliario & estructuras',
        description: 'Fabricación de mobiliario & estructuras metálicas 👨‍🏭 Transformamos espacios dandole armonía a tu hogar.',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWOtOWbUji3cYlsod2YPW5j9VzQVCjfo6OVQ&s',
        socials: {
            instagram: 'https://www.instagram.com/spritekosoluciones/',
            whatssap: getWhatsAppLink('Spriteko'),
        },
    }
];
