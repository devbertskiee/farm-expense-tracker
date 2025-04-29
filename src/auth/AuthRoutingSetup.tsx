import React from 'react';
import { Navigate, Route, Routes } from 'react-router';
import { LoginPage } from './login/LoginPage';
import { PATH } from '@/shared/lib';

export const AuthRoutingSetup = () => {
  return (
    <Routes>
      <Route index element={<LoginPage />} />
      <Route path='/login' element={<LoginPage />} />
      <Route path='*' element={<Navigate to={PATH.to404()} />} />
    </Routes>
  );
};
