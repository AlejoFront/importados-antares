import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from 'store';
import { Combo, Product } from 'core/domain/entities'

const initialStateCombos: Combo[] = []

const combosSlice = createSlice({
    name: 'Combos',
    initialState: initialStateCombos,
    reducers: {
        setCombosReducer(state, action: PayloadAction<(Omit<Combo, "products"> & { products: { product: Product; quantity: number }[] })[]>) {
            return action.payload.map(combo => ({
                ...combo,
                products: combo.products.map(p => ({
                    product: { ...p.product }, // ya es un Product completo
                    quantity: p.quantity
                }))
            }));
        },
        addComboReducer(state, action: PayloadAction<Combo>) {
            state.push(action.payload);
        },
        updateComboByIdReducer(state, action: PayloadAction<Combo>) {
            return state.map((combo) =>
                combo.id === action.payload.id ? { ...combo, ...action.payload } : combo
            );
        },
        deleteComboByIdReducer(state, action: PayloadAction<string>) {
            return state.filter((combo) => combo.id !== action.payload);
        },
    }
});

export const {
    setCombosReducer,
    addComboReducer,
    updateComboByIdReducer,
    deleteComboByIdReducer
} = combosSlice.actions;

export const selectCombosInfo = (state: RootState) => state.Combos;
export default combosSlice.reducer;