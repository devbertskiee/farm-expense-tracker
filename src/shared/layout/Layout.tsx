import { AUTH_LAYOUT, MAIN_LAYOUT } from '@/constants/app.constants';
import { useStore } from '@/store/useStore';
import { lazy, Suspense, useMemo } from 'react';

const layouts = {
  [MAIN_LAYOUT]: lazy(() => import('./MainLayout')),
  [AUTH_LAYOUT]: lazy(() => import('./AuthLayout'))
};

const Layout = () => {
  const isAuthenticated = useStore.use.isAuthenticated();

  const AppLayout = useMemo(() => {
    if (isAuthenticated) {
      return layouts[MAIN_LAYOUT];
    }
    return layouts[AUTH_LAYOUT];
  }, [isAuthenticated]);

  return (
    <Suspense fallback={<div>Please wait...</div>}>
      <AppLayout />
    </Suspense>
  );
};

export default Layout;
