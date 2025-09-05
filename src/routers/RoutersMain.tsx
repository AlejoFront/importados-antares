import { FC, Suspense, ReactNode } from 'react';
import { Routes, Route } from 'react-router-dom';
import { routerList } from './routes';
import GuardedRoute from './guardedRoute';
import { PageNotFound } from 'submodules';

interface IProps {
    isAuthenticated: boolean;
}

const renderRoutes = (
    routes: typeof routerList.public | typeof routerList.private | typeof routerList.shared,
    isAuthenticated: boolean,
    type: 'public' | 'private' | 'shared'
) =>
    routes
        .filter(r => r.enabled)
        .map(({ to, Component, isPrivate }, index) => {
            let redirectTo = '/';
            if (type === 'public') redirectTo = '/dashboard';
            if (type === 'private') redirectTo = '/auth/login';
            if (type === 'shared') redirectTo = '/dashboard';
            return (
                <Route
                    key={`${to}-${index}`}
                    path={to}
                    element={
                        isPrivate !== undefined ? (
                            <GuardedRoute
                                isAuthenticated={isAuthenticated}
                                requireAuth={isPrivate}
                                redirectTo={redirectTo}
                            >
                                <Suspense fallback="Cargando página...">
                                    <Component />
                                </Suspense>
                            </GuardedRoute>
                        ) : (
                            <Suspense fallback="Cargando página...">
                                <Component />
                            </Suspense>
                        )
                    }
                />
            )
        });

const RoutersMain: FC<IProps> = ({ isAuthenticated }) => {
    return (
        <Routes>
            {isAuthenticated
                ? renderRoutes(routerList.private, isAuthenticated, 'private')
                : renderRoutes(routerList.public, isAuthenticated, 'public')}
            {renderRoutes(routerList.shared, isAuthenticated, 'shared')}

            <Route path="*" element={<PageNotFound />} />
        </Routes>
    );
};

export default RoutersMain;
