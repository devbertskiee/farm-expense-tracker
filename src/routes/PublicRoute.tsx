import { appConfig } from '@/config/app.config';
import useAuth from '@/shared/hooks/use-auth';
import { Navigate, Outlet } from 'react-router';

const PublicRoute = () => {
  const { isAuthenticated } = useAuth();
  const { authenticatedEntryPath } = appConfig;

  return isAuthenticated ? <Navigate to={authenticatedEntryPath} /> : <Outlet />;
};

export default PublicRoute;
