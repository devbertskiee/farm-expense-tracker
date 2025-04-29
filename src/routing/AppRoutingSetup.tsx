import { Navigate, Route, Routes } from 'react-router';
import { AuthRoutingSetup, AuthGuard } from '@/auth';
import { ErrorsRoutingSetup } from '@/errors';
import { DashboardPage } from '@/features/dashboard';
import { PATH } from '@/shared/lib';

const AppRoutingSetup = () => {
  return (
    <Routes>
      <Route element={<AuthGuard requireAuth />}>
        <Route index element={<DashboardPage />} />
      </Route>
      <Route path='/error/:code' element={<ErrorsRoutingSetup />} />
      <Route element={<AuthGuard requireAuth={false} />}>
        <Route path='auth/*' element={<AuthRoutingSetup />} />
      </Route>
      <Route path='*' element={<Navigate to={PATH.to404()} />} />
    </Routes>
  );
};

export { AppRoutingSetup };
