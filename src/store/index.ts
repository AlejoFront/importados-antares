import { AnyAction, configureStore } from '@reduxjs/toolkit';
import Auth from 'store/slices/auth/auth.slice';
import Menu from 'store/slices/menu/menu.slice';
import Categories from 'store/slices/categories/categories.slice';
import Products from 'store/slices/products/products.slice';
export * from './hooks';


const store = configureStore({
    reducer: {
        Auth,
        Menu,
        Categories,
        Products
    }
})

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store