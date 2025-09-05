import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from 'store';
import { Product } from 'core/domain/entities'

const initialStateProducts: Product[] = []

const productsSlice = createSlice({
    name: 'Products',
    initialState: initialStateProducts,
    reducers: {
        setProductsReducer(state, action: PayloadAction<Product[]>) {
            return action.payload;
        },
        addProductReducer(state, action: PayloadAction<Product>) {
            state.push(action.payload);
        },
        updateProductByIdReducer(state, action: PayloadAction<Product>) {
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