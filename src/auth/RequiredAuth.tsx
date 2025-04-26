import React, { useEffect, useState } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router';

export const RequiredAuth = () => {
  const [isLoading, setIsLoading] = useState(true);
  const isAuth = false;
  const location = useLocation();

  useEffect(() => {
    setTimeout(() => setIsLoading(false), 500);
  }, []);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return isAuth ? <Outlet /> : <Navigate to='/auth/login' state={{ from: location }} replace />;
};
