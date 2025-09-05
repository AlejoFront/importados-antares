import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from 'store';
import { Category } from 'core/domain/entities'

const initialStateCategories: Category[] = []

const categoriesSlice = createSlice({
    name: 'Categories',
    initialState: initialStateCategories,
    reducers: {
        setCategoriesReducer(state, action: PayloadAction<Category[]>) {
            return action.payload;
        },
        addCategoryReducer(state, action: PayloadAction<Category>) {
            state.push(action.payload);
        },
        updateCategoryByIdReducer(state, action: PayloadAction<Category>) {
            return state.map((cat) =>
                cat.id === action.payload.id ? { ...cat, ...action.payload } : cat
            );
        },
        deleteCategoryByIdReducer(state, action: PayloadAction<string>) {
            return state.filter((cat) => cat.id !== action.payload);
        },
    }
});

export const {
    setCategoriesReducer,
    addCategoryReducer,
    updateCategoryByIdReducer,
    deleteCategoryByIdReducer
} = categoriesSlice.actions;

export const selectCategoriesInfo = (state: RootState) => state.Categories;
export default categoriesSlice.reducer;