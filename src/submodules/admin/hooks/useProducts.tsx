import { useEffect, useState, useMemo, useCallback } from 'react';
import { Product } from 'core/domain/entities/product';
import { ProductRepositoryImpl } from 'core/data/repositories/product.repository.impl';
import { ProductFirebaseDatasource } from 'core/data/datasources/remote/product.firebase.datasource';
import {
    GetProducts,
    CreateProduct,
    UpdateProduct,
    DeleteProduct
} from 'core/domain/usecases';
import { useAppSelector, useAppDispatch } from 'store/hooks';
import {
    selectProductsInfo,
    selectCategoriesInfo,
    addProductReducer,
    updateProductByIdReducer,
    deleteProductByIdReducer,
    setProductsReducer
} from 'store/slices';

type DeleteState = {
    loading: boolean;
    success: boolean;
    error: string | null;
};

export const useProducts = () => {
    const dispatch = useAppDispatch();
    const categories = useAppSelector(selectCategoriesInfo) || [];
    const products = useAppSelector(selectProductsInfo) || [];
    // UI States
    const [loading, setLoading] = useState(true);
    const [deleteState, setDeleteState] = useState<DeleteState>({
        loading: false,
        success: false,
        error: null,
    });

    const [editing, setEditing] = useState<{ isEditing: boolean; product?: Product }>({
        isEditing: false,
        product: undefined,
    });

    // Repository
    const repo = useMemo(() => new ProductRepositoryImpl(new ProductFirebaseDatasource()), []);

    // Load products
    useEffect(() => {
        if (!products || products.length === 0) {
            setLoading(true);
            const getProducts = new GetProducts(repo);
            getProducts.execute()
                .then((data) => dispatch(setProductsReducer(data)))
                .finally(() => setLoading(false));
            return;
        }
        setLoading(false);
    }, [dispatch, repo]);

    // Create or Update Product
    const handleProduct = useCallback(async (data: Product) => {
        if (editing.isEditing && editing.product?.id) {
            const updateProduct = new UpdateProduct(repo);
            const updated = await updateProduct.execute(editing.product.id, data);
            dispatch(updateProductByIdReducer(updated));
            setEditing({ isEditing: false });
            return;
        }
        const createProduct = new CreateProduct(repo);
        const created = await createProduct.execute(data);
        dispatch(addProductReducer(created));
    }, [dispatch, editing, repo]);

    // Delete Product
    const onDeleteProductById = useCallback(async (product: Product) => {
        if (!product.id) return;
        setDeleteState({ loading: true, success: false, error: null });

        try {
            const deleteProduct = new DeleteProduct(repo);
            await deleteProduct.execute(product.id);
            dispatch(deleteProductByIdReducer(product.id));
            setDeleteState({ loading: false, success: true, error: null });
        } catch (err) {
            setDeleteState({ loading: false, success: false, error: (err as Error).message });
        }
    }, [dispatch, repo]);

    // Reset delete state
    const resetDeleteState = useCallback(() => {
        setDeleteState({ loading: false, success: false, error: null });
    }, []);


    return {
        categories,
        products,
        loading,
        handleProduct,
        editing,
        setEditing,
        onDeleteProductById,
        deleteState,
        resetDeleteState,
    }
}

export default useProducts