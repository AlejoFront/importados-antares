import { BrowserRouter as Router } from 'react-router-dom';
import { useAuth } from 'hooks/useAuth';
import { useInitialData } from 'hooks'
import RoutersMain from './RoutersMain';

export const AppRoutes = () => {
    const { loading } = useInitialData();
    const { isAuthenticated, isLoading } = useAuth({ init: true });


    if (isLoading || loading) return <>Cargando.....</>;

    return (
        <Router
            future={{
                v7_relativeSplatPath: true,
                v7_startTransition: true
            }}
        >
            <RoutersMain isAuthenticated={isAuthenticated} />
        </Router>
    );
};

export default AppRoutes;
