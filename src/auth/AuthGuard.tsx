import { ScreenLoader } from '@/shared/components/ScreenLoader';
import { MainLayout } from '@/shared/layout/MainLayout';
import { PATH } from '@/shared/lib/path';
import { useStore } from '@/store/useStore';
import React, { FC, PropsWithChildren } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router';

interface IAuthGuard {
  requireAuth: boolean;
}

export const AuthGuard: FC<PropsWithChildren<IAuthGuard>> = ({ children, requireAuth = true }) => {
  const isAuthenticated = useStore.use.isAuthenticated();
  const loading = useStore.use.loading();
  const location = useLocation();

  //simulated loading
  if (loading) {
    return <ScreenLoader />;
  }

  if (requireAuth) {
    return isAuthenticated ? (
      <MainLayout>
        <Outlet />
      </MainLayout>
    ) : (
      <Navigate to={PATH.toLogin()} state={{ from: location }} replace />
    );
  } else {
    return !isAuthenticated ? (
      <>{children ? children : <Outlet />}</>
    ) : (
      <Navigate to={PATH.toDashboard()} state={{ from: location }} replace />
    );
  }
};
