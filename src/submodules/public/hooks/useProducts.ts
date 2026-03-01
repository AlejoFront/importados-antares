import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Combo, Product } from 'core'
import { selectProductsInfo, selectCombosInfo } from 'store/slices';
import { useAppSelector } from 'store/hooks';
import { formatCurrency } from 'shared/utils';
export const useProducts = () => {
    const navigate = useNavigate();
    const [productById, setProductById] = useState<Product & { combos?: Combo[] }>();
    const products = useAppSelector(selectProductsInfo) || [];
    const combos = useAppSelector(selectCombosInfo) || [];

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

    const searchProductById = (id: string) => {
        const product = products.find((product) => product.id === id);
        if (!product) return;
        const relatedCombos = combos.filter((combo) =>
            combo.products.some((cp) => cp.product.id)
        );
        setProductById({
            ...product,
            combos: relatedCombos
        })
    }

    const sendWhatsAPP = (product: any) => {
        const message = `Hola , estoy interesado en obtener más información sobre: \n${product.name} \n Precio: ${formatCurrency(product.price)}
            \n¿Podrían darme más detalles, por favor? ¡Muchas gracias! `;
        const url = `https://wa.me/573046587690?text=${encodeURIComponent(message)}`;
        window.open(url, '_blank')
    }

    return {
        products,
        combos,
        navigate,
        buildTextInventory,
        sendWhatsAPP,
        productById,
        searchProductById
    }
}

export default useProducts