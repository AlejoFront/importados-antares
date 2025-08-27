import { useEffect, useState } from 'react';
import { useAppSelector, useAppDispatch } from 'store/hooks';
import { selectCategoriesInfo, addCategoryReducer, updateCategoryByIdReducer, deleteCategoryByIdReducer } from 'store/slices';
import { ICategory } from 'shared/db/model';
import { addNewCategory, updateCategoryById, deleteCategoryById } from 'shared/db';

export const useProducts = () => {
    const dispatch = useAppDispatch();
    const [isEdit, setIsEdit] = useState<boolean>(false);
    const [categoryRowId, setCategoryRowId] = useState<string | number | null>(null);
    const [categoryToDelete, setCategoryToDelete] = useState<ICategory | null>(null);
    const [loadingDelete, setLoadingDelete] = useState(false);
    const [successDelete, setSuccessDelete] = useState(false);
    const [errorDelete, setErrorDelete] = useState<string | null>(null);

    const [editCategory, setEditCategory] = useState<ICategory>();
    const categories = useAppSelector(selectCategoriesInfo) || [];

    const handleProduct = async (data: any) => {
        console.log(data)
        return;
        if (isEdit) {
            await updateCategoryById(data.id!, data)
            dispatch(updateCategoryByIdReducer({ id: data.id!, ...data }));
            setIsEdit(false);
            setEditCategory(undefined);
            return;
        }
        await onAddCategory(data);
    };

    const onAddCategory = async (data: ICategory) => {
        const { id } = await addNewCategory(data);
        dispatch(addCategoryReducer({ ...data, id }));
    }


    const onDeleteCategoryById = async (category: ICategory) => {
        if (!editCategory) {
            await deleteCategoryById(category.id!);
            dispatch(deleteCategoryByIdReducer(category.id!));
            return;
        }
    }


    return {
        dispatch,
        categories,
        handleProduct,
        editCategory,
        setEditCategory,
        deleteCategoryById,
        setIsEdit,
        isEdit,
        onDeleteCategoryById,
        categoryRowId,
        setCategoryRowId,
        categoryToDelete,
        setCategoryToDelete,
        loadingDelete,
        setLoadingDelete,
        successDelete,
        setSuccessDelete,
        errorDelete,
        setErrorDelete
    }
}

export default useProducts