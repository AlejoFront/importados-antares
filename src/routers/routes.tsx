import { lazy } from 'react';
import { IRouterList } from './interface';
import { PageNotFound } from 'submodules';
import { Navigate } from 'react-router-dom';

// Lazy imports
const LazyPublicHome = lazy(() => import('submodules/public/pages/home/home.page'));
const LazyPublicProduct = lazy(() => import('submodules/public/pages/product/product.page'));
const LazyPublicAboutMe = lazy(() => import('submodules/public/pages/about-me/about-me.page'));
const LazyPublicClientsAlliances = lazy(() => import('submodules/public/pages/clients-alliances/clients-alliances.page'));
const LazyPublicLogin = lazy(() => import('submodules/auth/pages/login/login.page'));

const LazyPrivateHome = lazy(() => import('submodules/admin/pages/home/homePrivate.page'));
const LazyCategories = lazy(() => import('submodules/admin/pages/categories/categories.page'));
const LazyCombos = lazy(() => import('submodules/admin/pages/combos/combos.page'));
const LazyProducts = lazy(() => import('submodules/admin/pages/products/products.page'));

export const routerList: IRouterList = {
    public: [
        { enabled: true, to: '/', path: '/', Component: LazyPublicHome, isPrivate: false },
        { enabled: true, to: '/auth/login', path: 'auth/login', Component: LazyPublicLogin, isPrivate: false },
        { enabled: true, to: '/product/:id', path: 'product/:id', Component: LazyPublicProduct, isPrivate: false },
        { enabled: true, to: '/about-me', path: 'about-me', Component: LazyPublicAboutMe, isPrivate: false },
        { enabled: true, to: '/clients-alliances', path: 'clients-alliances', Component: LazyPublicClientsAlliances, isPrivate: false },
    ],
    private: [
        { enabled: true, to: '/', path: '/', Component: LazyPrivateHome, isPrivate: true },
        { enabled: true, to: '/dashboard', path: '/dashboard', Component: LazyPrivateHome, isPrivate: true },
        { enabled: true, to: '/categories', path: '/categories', Component: LazyCategories, isPrivate: true },
        { enabled: true, to: '/combos', path: '/combos', Component: LazyCombos, isPrivate: true },
        { enabled: true, to: '/products', path: '/products', Component: LazyProducts, isPrivate: true },
    ],
    shared: [
        { enabled: true, to: '/404', path: '/page-not-found', Component: PageNotFound },
        { enabled: true, to: '*', path: '*', Component: () => <Navigate to="/" /> },
    ],
};
