import { useEffect, useState, useMemo } from 'react';
import { MenuGroup } from 'core/domain/entities';
import { MenuRepositoryImpl } from 'core/data/repositories/menu.repository.imp';
import { MenuFirebaseDatasource } from 'core/data/datasources/remote/menu.firebase.datasource';
import {
    GetMenu
} from 'core/domain/usecases';

import { useAppSelector, useAppDispatch } from 'store/hooks';
import { selectMenuInfo, setAuth, setMenu } from 'store/slices';


export const useMenu = () => {
    const [loading, setLoading] = useState(false);
    const dispatch = useAppDispatch();
    const menu = useAppSelector(selectMenuInfo) || [];
    // Repository
    const repo = useMemo(() => new MenuRepositoryImpl(new MenuFirebaseDatasource()), []);
    useEffect(() => {
        setLoading(true);
        const getMenu = new GetMenu(repo);

        getMenu.execute()
            .then((menu: MenuGroup[]) => {
                dispatch(setMenu(menu));
                setLoading(false);
            });
        return () => { };
    }, [dispatch, repo]);

    return {
        menu,
        loading
    };
};
