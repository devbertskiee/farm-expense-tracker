import { Suspense } from 'react';
import { appConfig } from '@/config/app.config';
import { Navigate, Route, Routes } from 'react-router';
import ProtectedRoute from './ProtectedRoute';
import { protectedRoutes, publicRoutes } from '@/config/route.config';
import AuthorityGuard from './AuthorityGuard';
import AppRoute from './AppRoute';
import NotFoundPage from '@/shared/components/NotFound';
import PublicRoute from './PublicRoute';

const AllRoutes = () => {
  const { authenticatedEntryPath, rootPath } = appConfig;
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
              <AuthorityGuard userAuthority={['admin']} authority={route.authority}>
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
    <Suspense fallback={<div>Please Wait from View...</div>}>
      <AllRoutes />
    </Suspense>
  );
};

export default View;
