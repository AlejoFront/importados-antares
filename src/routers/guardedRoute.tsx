import { FC, ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';

interface GuardedRouteProps {
    children: ReactNode;
    isAuthenticated: boolean;
    requireAuth: boolean;
    redirectTo?: string;
}

export const GuardedRoute: FC<GuardedRouteProps> = ({
    children,
    isAuthenticated,
    requireAuth,
    redirectTo = "/"
}) => {
    const location = useLocation();
    if (requireAuth && !isAuthenticated) {
        if (location.pathname !== '/auth/login') {
            return <Navigate to="/auth/login" replace />;
        }
    }
    if (!requireAuth && isAuthenticated) {
        if (location.pathname !== redirectTo) {
            return <Navigate to={redirectTo} replace />
        }
    };
    return <>{children}</>;
};

export default GuardedRoute;
