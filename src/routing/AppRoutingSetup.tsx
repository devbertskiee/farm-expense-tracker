import { Navigate, Route, Routes } from 'react-router';
import { AuthRoutingSetup, AuthGuard } from '@/auth';
import { ErrorsRoutingSetup } from '@/errors';
import { DashboardPage } from '@/features/dashboard';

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
      <Route path='*' element={<Navigate to='/error/404' />} />
    </Routes>
  );
};

export { AppRoutingSetup };
