import { createAsyncThunk } from '@reduxjs/toolkit';
import { AuthRepositoryImpl } from 'core/data/repositories/auth.repository.imp';
import { AuthFirebaseDatasource } from 'core/data/datasources/remote/auth.firebase.datasource';
import { setAuth } from './auth.slice';

const repo = new AuthRepositoryImpl(new AuthFirebaseDatasource());

export const logoutUser = createAsyncThunk(
    'auth/logout',
    async (_, { dispatch }) => {
        await repo.deleteSession();
        dispatch(setAuth({ isAuthenticated: false, isLoading: false }));
    }
);
