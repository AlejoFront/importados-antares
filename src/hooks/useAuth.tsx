import { useEffect, useState, useMemo, useCallback } from 'react';
import { IUser } from 'core/domain/entities/auth';
import { AuthRepositoryImpl } from 'core/data/repositories/auth.repository.imp';
import { AuthFirebaseDatasource } from 'core/data/datasources/remote/auth.firebase.datasource';
import {
  GetStateSession,
  CreateSession,
  DeleteSession
} from 'core/domain/usecases';

import { useAppSelector, useAppDispatch } from 'store/hooks';
import { selectAuthInfo, setAuth, setMenu } from 'store/slices';


export const useAuth = (options?: { init?: boolean, navigate?: (path: string) => void }) => {
  const { init = true, navigate } = options || {};
  const dispatch = useAppDispatch();
  const { isAuthenticated, isLoading } = useAppSelector(selectAuthInfo);
  // Repository
  const repo = useMemo(() => new AuthRepositoryImpl(new AuthFirebaseDatasource()), []);
  useEffect(() => {
    if (!init) return;
    dispatch(setAuth({ isAuthenticated: false, isLoading: true }));
    const getState = new GetStateSession(repo);

    getState.execute()
      .then((user) => {
        if (user) {
          dispatch(setAuth({ isAuthenticated: true, isLoading: false }));
          return;
        }
        dispatch(setAuth({ isAuthenticated: false, isLoading: false }));
      })
      .catch(() => {
        dispatch(setAuth({ isAuthenticated: false, isLoading: false }));
      });
    return () => { };
  }, [dispatch, repo, init]);

  const createSession = useCallback(async (data: IUser): Promise<void> => {
    dispatch(setAuth({ isAuthenticated: false, isLoading: false }));
    const create = new CreateSession(repo);
    try {
      await create.execute(data);
      dispatch(setAuth({ isAuthenticated: true, isLoading: false }));
    } catch (err: any) {
      dispatch(setAuth({ isAuthenticated: false, isLoading: false }));
      throw new Error(err.message || "Error al iniciar sesión");
    }
  }, [dispatch, repo]);

  const deleteSession = useCallback(async () => {
    const delelteSession = new DeleteSession(repo);

    try {
      await delelteSession.execute();
      dispatch(setAuth({ isAuthenticated: false, isLoading: false }));
      navigate?.('/auth/login');
    } catch (err) {

      throw err;
    }
  }, [dispatch, repo, navigate]);

  return {
    isAuthenticated,
    isLoading,
    createSession,
    deleteSession,
  };
};
