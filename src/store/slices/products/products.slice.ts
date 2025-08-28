import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from 'store';
import { IProduct } from 'shared/db/model'

const initialStateProducts: IProduct[] = []

const productsSlice = createSlice({
    name: 'Products',
    initialState: initialStateProducts,
    reducers: {
        setProductsReducer(state, action: PayloadAction<IProduct[]>) {
            return action.payload;
        },
        addProductReducer(state, action: PayloadAction<IProduct>) {
            state.push(action.payload);
        },
        updateProductByIdReducer(state, action: PayloadAction<IProduct & { id: string }>) {
            return state.map((prod) =>
                prod.id === action.payload.id ? { ...prod, ...action.payload } : prod
            );
        },
        deleteProductByIdReducer(state, action: PayloadAction<string>) {
            return state.filter((prod) => prod.id !== action.payload);
        },
    }
});

export const {
    setProductsReducer,
    addProductReducer,
    updateProductByIdReducer,
    deleteProductByIdReducer
} = productsSlice.actions;

export const selectProductsInfo = (state: RootState) => state.Products;
export default productsSlice.reducer;