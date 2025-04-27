import { MainLayout } from '@/shared/layout/MainLayout';
import React, { FC, PropsWithChildren, useEffect, useState } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router';

interface IAuthGuard {
  requireAuth: boolean;
}

export const AuthGuard: FC<PropsWithChildren<IAuthGuard>> = ({ children, requireAuth = true }) => {
  const [isLoading, setIsLoading] = useState(true);
  const location = useLocation();

  //todo
  const isAuth = false;

  //todo
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 500);

    return () => clearTimeout(timer);
  }, []);

  //simulated loading
  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (requireAuth) {
    return isAuth ? (
      <MainLayout>
        <Outlet />
      </MainLayout>
    ) : (
      <Navigate to='/auth/login' state={{ from: location }} replace />
    );
  } else {
    return !isAuth ? (
      <>{children ? children : <Outlet />}</>
    ) : (
      <Navigate to='/' state={{ from: location }} replace />
    );
  }
};
