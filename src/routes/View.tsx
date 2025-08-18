import { appConfig } from '@/config/app.config';
import { protectedRoutes, publicRoutes } from '@/config/route.config';
import Loading from '@/shared/components/Loading';
import NotFoundPage from '@/shared/components/NotFound';
import { useAppStore } from '@/store/useStore';
import { Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router';
import AppRoute from './AppRoute';
import AuthorityGuard from './AuthorityGuard';
import ProtectedRoute from './ProtectedRoute';
import PublicRoute from './PublicRoute';

const AllRoutes = () => {
  const { authenticatedEntryPath, rootPath } = appConfig;
  const currentUser = useAppStore.use.currentUser();
  return (
    <Routes>
      {/* Protected */}
      <Route path={rootPath} element={<ProtectedRoute />}>
        <Route path={rootPath} element={<Navigate to={authenticatedEntryPath} />} />

        {protectedRoutes.map((route, index) => (
          <Route
            key={route.key + index}
            path={route.path}
            element={
              <AuthorityGuard
                userAuthority={currentUser?.user_metadata?.role}
                authority={route.authority}
              >
                <AppRoute component={route.element} {...route.meta} />
              </AuthorityGuard>
            }
          />
        ))}
        <Route path='/not-found' element={<NotFoundPage />} />
        <Route path='*' element={<NotFoundPage />} />
      </Route>

      {/* Public */}
      <Route path={rootPath} element={<PublicRoute />}>
        {publicRoutes.map((route, index) => (
          <Route
            key={route.key + index}
            path={route.path}
            element={<AppRoute component={route.element} {...route.meta} />}
          />
        ))}
      </Route>
    </Routes>
  );
};

const View = () => {
  return (
    <Suspense fallback={<Loading loading={true} />}>
      <AllRoutes />
    </Suspense>
  );
};

export default View;
