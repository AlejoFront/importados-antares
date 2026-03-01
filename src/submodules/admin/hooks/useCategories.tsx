import { useEffect, useState, useMemo, useCallback } from 'react';
import { Category } from 'core/domain/entities/category';
import { CategoryRepositoryImpl } from 'core/data/repositories/category.repository.impl';
import { CategoryFirebaseDatasource } from 'core/data/datasources/remote/category.firebase.datasource';
import { GetCategories, UpdateCategory, DeleteCategory, CreateCategory } from 'core/domain/usecases';
import { useAppSelector, useAppDispatch } from 'store/hooks';
import {
    setCategoriesReducer,
    selectCategoriesInfo,
    addCategoryReducer,
    updateCategoryByIdReducer,
    deleteCategoryByIdReducer
} from 'store/slices';

type DeleteState = {
    loading: boolean;
    success: boolean;
    error: string | null;
}

export const useCategories = () => {
    const dispatch = useAppDispatch();
    const categories = useAppSelector(selectCategoriesInfo) || [];

    // UI states
    const [loading, setLoading] = useState(true);
    const [deleteState, setDeleteState] = useState<DeleteState>({
        loading: false,
        success: false,
        error: null,
    });

    const [editing, setEditing] = useState<{ isEditing: boolean; category?: Category }>({
        isEditing: false,
        category: undefined,
    });

    const repo = useMemo(() => new CategoryRepositoryImpl(new CategoryFirebaseDatasource()), []);

    useEffect(() => {
        if (!categories || categories.length === 0) {
            setLoading(true);
            const getCategories = new GetCategories(repo);
            getCategories.execute()
                .then((data) => dispatch(setCategoriesReducer(data)))
                .finally(() => setLoading(false));
            return;
        }
        setLoading(false);
        // eslint-disable-next-line
    }, [dispatch, repo]);

    const handleCategory = useCallback(async (data: Category) => {
        const normalizedData = {
            ...data,
            iconClass: data.iconClass ?? ''
        };
        if (editing.isEditing && editing.category?.id) {
            const updateCategory = new UpdateCategory(repo);
            const updated = await updateCategory.execute({ id: editing.category.id, ...normalizedData });
            dispatch(updateCategoryByIdReducer(updated));
            setEditing({ isEditing: false });
            return;
        }
        const createCategory = new CreateCategory(repo);
        const created = await createCategory.execute(normalizedData);
        dispatch(addCategoryReducer(created));
    }, [dispatch, editing, repo]);

    const onDeleteCategoryById = useCallback(async (category: Category) => {
        if (!category.id) return;
        setDeleteState({ loading: true, success: false, error: null });

        try {
            const deleteCategory = new DeleteCategory(repo);
            await deleteCategory.execute(category.id);
            dispatch(deleteCategoryByIdReducer(category.id));
            setDeleteState({ loading: false, success: true, error: null });
        } catch (err) {
            setDeleteState({ loading: false, success: false, error: (err as Error).message });
        }
    }, [dispatch, repo]);

    const resetDeleteState = useCallback(() => {
        setDeleteState({ loading: false, success: false, error: null });
    }, []);


    return {
        categories,
        loading,
        handleCategory,
        editing,
        setEditing,
        onDeleteCategoryById,
        deleteState,
        resetDeleteState
    }
}

export default useCategories