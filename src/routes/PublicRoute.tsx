import { appConfig } from '@/config/app.config';
import { useStore } from '@/store/useStore';
import { Navigate, Outlet } from 'react-router';

const PublicRoute = () => {
  const isAuthenticated = useStore.use.isAuthenticated();
  const { authenticatedEntryPath } = appConfig;

  return isAuthenticated ? <Navigate to={authenticatedEntryPath} /> : <Outlet />;
};

export default PublicRoute;
