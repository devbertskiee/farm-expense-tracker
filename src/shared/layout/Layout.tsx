import { AUTH_LAYOUT, MAIN_LAYOUT } from '@/constants/app.constants';
import { lazy, Suspense, useEffect, useMemo } from 'react';
import Loading from '../components/Loading';
import useAuth from '../hooks/use-auth';

const layouts = {
  [MAIN_LAYOUT]: lazy(() => import('./MainLayout')),
  [AUTH_LAYOUT]: lazy(() => import('./AuthLayout'))
};

const Layout = () => {
  const { fetchAllUsers, isAuthenticated, handleOnAuthStateChanged } = useAuth();

  useEffect(() => {
    // get all users during initial load
    fetchAllUsers();

    //listed to auth changes
    const { data } = handleOnAuthStateChanged();

    return () => data.subscription.unsubscribe();
  }, []);

  const AppLayout = useMemo(() => {
    if (isAuthenticated) {
      return layouts[MAIN_LAYOUT];
    }
    return layouts[AUTH_LAYOUT];
  }, [isAuthenticated]);

  return (
    <Suspense fallback={<Loading loading={true} />}>
      <AppLayout />
    </Suspense>
  );
};

export default Layout;
