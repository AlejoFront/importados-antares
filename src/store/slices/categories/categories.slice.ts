import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from 'store';
import { ICategory } from 'shared/db/model'

const initialStateCategories: ICategory[] = []

const categoriesSlice = createSlice({
    name: 'Categories',
    initialState: initialStateCategories,
    reducers: {
        setCategoriesReducer(state, action: PayloadAction<ICategory[]>) {
            return action.payload;
        },
        addCategoryReducer(state, action: PayloadAction<ICategory>) {
            state.push(action.payload);
        },
        updateCategoryByIdReducer(state, action: PayloadAction<ICategory & { id: string }>) {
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