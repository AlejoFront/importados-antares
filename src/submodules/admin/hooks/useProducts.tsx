import { useEffect, useState } from 'react';
import { useAppSelector, useAppDispatch } from 'store/hooks';
import { selectProductsInfo, selectCategoriesInfo, addProductReducer, updateProductByIdReducer, deleteProductByIdReducer } from 'store/slices';
import { IProduct } from 'shared/db/model';
import { addNewProduct, updateProductById, deleteProductById } from 'shared/db';

export const useProducts = () => {
    const dispatch = useAppDispatch();
    const [isEdit, setIsEdit] = useState<boolean>(false);
    const [productRowId, setProductRowId] = useState<string | number | null>(null);
    const [productToDelete, setProductToDelete] = useState<IProduct | null>(null);
    const [loadingDelete, setLoadingDelete] = useState(false);
    const [successDelete, setSuccessDelete] = useState(false);
    const [errorDelete, setErrorDelete] = useState<string | null>(null);

    const [editProduct, setEditProduct] = useState<IProduct>();
    const categories = useAppSelector(selectCategoriesInfo) || [];
    const products = useAppSelector(selectProductsInfo) || [];

    const handleProduct = async (data: any) => {
        if (isEdit) {
            await updateProductById(data.id!, data)
            dispatch(updateProductByIdReducer({ id: data.id!, ...data }));
            setIsEdit(false);
            setEditProduct(undefined);
            return;
        }
        await onAddProduct(data);
    };

    const onAddProduct = async (data: IProduct) => {
        const { id } = await addNewProduct(data);
        dispatch(addProductReducer({ ...data, id }));
    }


    const onDeleteProductById = async (category: IProduct) => {
        if (!editProduct) {
            await deleteProductById(category.id!);
            dispatch(deleteProductByIdReducer(category.id!));
            return;
        }
    }


    return {
        dispatch,
        categories,
        products,
        handleProduct,
        editProduct,
        setEditProduct,
        deleteProductById,
        setIsEdit,
        isEdit,
        onDeleteProductById,
        productRowId,
        setProductRowId,
        productToDelete,
        setProductToDelete,
        loadingDelete,
        setLoadingDelete,
        successDelete,
        setSuccessDelete,
        errorDelete,
        setErrorDelete
    }
}

export default useProducts