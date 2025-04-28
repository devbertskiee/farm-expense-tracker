import { ScreenLoader } from '@/shared/components';
import { useAuth } from '@/shared/context';
import { MainLayout } from '@/shared/layout/MainLayout';
import React, { FC, PropsWithChildren } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router';

interface IAuthGuard {
  requireAuth: boolean;
}

export const AuthGuard: FC<PropsWithChildren<IAuthGuard>> = ({ children, requireAuth = true }) => {
  const { isAuthenticated, loading } = useAuth();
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
      <Navigate to='/auth/login' state={{ from: location }} replace />
    );
  } else {
    return !isAuthenticated ? (
      <>{children ? children : <Outlet />}</>
    ) : (
      <Navigate to='/' state={{ from: location }} replace />
    );
  }
};
