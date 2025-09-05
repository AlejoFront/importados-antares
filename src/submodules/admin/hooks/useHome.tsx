import { useAppSelector } from 'store/hooks';
import {
    selectCategoriesInfo,
    selectCombosInfo,
    selectProductsInfo
} from 'store/slices';

export const useHome = () => {

    const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];
    const categories = useAppSelector(selectCategoriesInfo);
    const combos = useAppSelector(selectCombosInfo);
    const products = useAppSelector(selectProductsInfo);

    const productsByCategory = categories.map(cat => {
        const productsInCategory = products.filter(p =>
            p.category.some(c => c.value === cat.id)
        );

        return {
            name: cat.name,
            value: productsInCategory.length,
            products: productsInCategory.map(p => p.name)
        };
    });

    const productUsage = products.map(prod => ({
        name: prod.name,
        value: combos.reduce((acc, combo) => {
            return acc + combo.products.filter(cp => cp.product.id === prod.id).length;
        }, 0)
    }));

    return {
        categories, combos, products,
        COLORS, productsByCategory, productUsage
    }
}

export default useHome