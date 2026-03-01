import { useEffect, useState, useMemo, useCallback } from 'react';
import { Combo } from 'core/domain/entities/combo';
import { ComboRepositoryImpl } from 'core/data/repositories/combo.repository.impl';
import { ComboFirebaseDatasource } from 'core/data/datasources/remote/combo.firebase.datasource';
import {
    GetCombos,
    CreateCombo,
    UpdateCombo,
    DeleteCombo
} from 'core/domain/usecases';
import { useAppSelector, useAppDispatch } from 'store/hooks';
import {
    selectCombosInfo,
    selectProductsInfo,
    addComboReducer,
    updateComboByIdReducer,
    deleteComboByIdReducer,
    setCombosReducer
} from 'store/slices';
import { fileToBase64 } from 'shared/utils';
import { adaptCombo } from 'store/thunks';
type DeleteState = {
    loading: boolean;
    success: boolean;
    error: string | null;
};

export const useCombos = () => {
    const dispatch = useAppDispatch();
    const combos = useAppSelector(selectCombosInfo) || [];
    const products = useAppSelector(selectProductsInfo) || [];
    // UI States
    const [loading, setLoading] = useState(true);
    const [deleteState, setDeleteState] = useState<DeleteState>({
        loading: false,
        success: false,
        error: null,
    });

    const [editing, setEditing] = useState<{ isEditing: boolean; product?: Combo }>({
        isEditing: false,
        product: undefined,
    });

    // Repository
    const repo = useMemo(() => new ComboRepositoryImpl(new ComboFirebaseDatasource()), []);

    // Load combos
    useEffect(() => {
        if (!combos || combos.length === 0) {
            setLoading(true);
            const getCombos = new GetCombos(repo);
            getCombos.execute()
                .then((data) => dispatch(setCombosReducer(data)))
                .finally(() => setLoading(false));
            return;
        }
        setLoading(false);
        // eslint-disable-next-line
    }, [dispatch, repo]);

    // Create or Update Combo
    const handleCombo = useCallback(async (data: Combo) => {
        if (editing.isEditing && editing.product?.id) {
            const updateCombo = new UpdateCombo(repo);
            const updated = await updateCombo.execute(editing.product.id, data);
            dispatch(updateComboByIdReducer(updated));
            setEditing({ isEditing: false });
            return;
        }
        data = await uploadedImages(data);
        const createCombo = new CreateCombo(repo);
        const created = await createCombo.execute(data);
        dispatch(addComboReducer(adaptCombo(created, products)));
        // eslint-disable-next-line
    }, [dispatch, editing, repo]);

    const uploadedImages = async (data: Combo): Promise<Combo> => {
        const { gallery } = data;
        if (gallery && gallery.length > 0) {
            const uploadedGallery = await Promise.all(
                gallery
                    .filter((img) => img instanceof File)
                    .map((img) => fileToBase64(img as File))
            );
            data.gallery = uploadedGallery.map((img) => img);
        }

        return data;

    }

    // Delete Combo
    const onDeleteComboById = useCallback(async (product: Combo) => {
        if (!product.id) return;
        setDeleteState({ loading: true, success: false, error: null });

        try {
            const deleteCombo = new DeleteCombo(repo);
            await deleteCombo.execute(product.id);
            dispatch(deleteComboByIdReducer(product.id));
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
        combos,
        products,
        loading,
        editing,
        setEditing,
        deleteState,
        setDeleteState,
        handleCombo,
        onDeleteComboById,
        resetDeleteState
    }
}

export default useCombos