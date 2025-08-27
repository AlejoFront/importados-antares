import { useState } from 'react';
import { productsMock } from 'shared/mooks';
export const useProducts = () => {
    const [products, setProducts] = useState(productsMock);

    const buildTextInventory = (inventory: number): { text: string; color: string; } => {
        const texts = {
            baja: {
                text: `Muy poca disponibilidad (${inventory > 1 ? inventory + ' Disponibles' : inventory + ' Disponible'})`,
                color: 'red'
            },
            media: {
                text: `Poca disponibilidad (${inventory} Disponibles)`,
                color: 'yellow'
            },
            alta: {
                text: `Disponibles (${inventory} Disponibles)`,
                color: 'green'
            }
        }
        if (inventory <= 10) {
            return texts['baja']
        }
        if (inventory > 10 && inventory < 20) {
            return texts['media']
        }
        return texts['alta']
    }

    const sendWhatsAPP = (product: any) => {
        const typeMap: Record<string, string> = {
            "silla": "Silla",
            "silla exterior": " Silla exterior",
            "silla de oficina": " Silla de oficina",
            "silla gamer": " Silla gamer",
            "silla para barras": " Silla para barra",
            "silla para comedor": " Silla para comedor",
            "accesorio para el hogar": " Accesorio para el hogar",
            "porta macetas": " Porta macetas",
            "espejo": " Espejo"
        };
        const productTypeKey = product.type.toLowerCase();
        const label = typeMap[productTypeKey] || product.type;

        const message = `Hola , estoy interesado en obtener más información sobre el producto: \nTipo: ${label} \nNombre: ${product.name}\n¿Podrían darme más detalles, por favor? ¡Muchas gracias! `;
        const url = `https://wa.me/573046587690?text=${encodeURIComponent(message)}`;
        window.open(url, '_blank')
    }

    return {
        products,

        buildTextInventory,
        sendWhatsAPP
    }
}

export default useProducts