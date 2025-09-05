import { useEffect } from 'react';
import { useMenu } from './useMenu'
import { useProducts } from 'submodules/admin/hooks/useProducts';
import { useCategories } from 'submodules/admin/hooks/useCategories';
import { useCombos } from 'submodules/admin/hooks/useCombos';

export const useInitialData = () => {
    const menuHook = useMenu();
    const productsHook = useProducts();
    const categoriesHook = useCategories();
    const combosHook = useCombos();

    const { menu, loading: loadingMenu } = menuHook;
    const { products, loading: loadingProducts } = productsHook;
    const { categories, loading: loadingCategories } = categoriesHook;
    const { combos, loading: loadingCombos } = combosHook;

    const loading = loadingMenu || loadingProducts || loadingCategories || loadingCombos;

    useEffect(() => {
    }, []);

    return {
        menu,
        products,
        categories,
        combos,
        loading
    };
};

export default useInitialData;
