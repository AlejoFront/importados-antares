import { Combo, ComboProduct, Product, ComboRawProduct, ComboInput } from 'core/domain/entities';

export const adaptCombo = (combo: ComboInput, products: Product[]): Combo => {
    const productMap = new Map(products.map(p => [p.id, p]));

    const comboProducts: ComboProduct[] = combo.products.map((item) => {
        if ('product' in item) {
            return {
                product: item.product,
                quantity: Number(item.quantity),
            };
        }
        const productDetail = productMap.get(item.id);

        if (!productDetail) {
            throw new Error(`Producto con id ${item.id} no encontrado`);
        }

        return {
            product: productDetail,
            quantity: Number(item.quantity),
        };
    });

    return {
        id: combo.id,
        name: combo.name,
        totalPrice: combo.totalPrice,
        products: comboProducts,
        images: { galery: [], principal: [], secundary: [] },
        description: combo.description ?? ""
    };
};