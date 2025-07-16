import { appConfig } from '@/config/app.config';
import { REDIRECTED_URL } from '@/constants/app.constants';
import { useStore } from '@/store/useStore';
import { Navigate, Outlet, useLocation } from 'react-router';

const ProtectedRoute = () => {
  const location = useLocation();
  const isAuthenticated = useStore.use.isAuthenticated();
  const { unAuthenticatedEntryPath, authPath } = appConfig;

  console.log(isAuthenticated);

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
