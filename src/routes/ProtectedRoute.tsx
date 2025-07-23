import { appConfig } from '@/config/app.config';
import { REDIRECTED_URL } from '@/constants/app.constants';
import useAuth from '@/shared/hooks/use-auth';
import { Navigate, Outlet, useLocation } from 'react-router';

const ProtectedRoute = () => {
  const location = useLocation();
  const { isAuthenticated } = useAuth();
  const { unAuthenticatedEntryPath, authPath } = appConfig;

  if (!isAuthenticated) {
    return (
      <Navigate
        to={`${authPath}${unAuthenticatedEntryPath}?${REDIRECTED_URL}=${location.pathname}`}
        replace
      />
    );
  }

  return <Outlet />;
};

export default ProtectedRoute;
