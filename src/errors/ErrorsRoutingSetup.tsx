import { Route, Routes } from 'react-router';

import { Navigate } from 'react-router';
import { ErrorsPage } from '@/errors';
import { PATH } from '@/shared/lib';

export const ErrorsRoutingSetup = () => {
  return (
    <Routes>
      <Route index element={<ErrorsPage />} />
      <Route path='403' element={<ErrorsPage />} />
      <Route path='*' element={<Navigate to={PATH.to404()} />} />
    </Routes>
  );
};
