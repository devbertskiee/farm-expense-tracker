import { Navigate, Route, Routes } from 'react-router';
import { AuthGuard } from '@/auth/AuthGuard';
import { AuthRoutingSetup } from '@/auth/AuthRoutingSetup';
import { ErrorsRoutingSetup } from '@/errors/ErrorsRoutingSetup';
import { DashboardPage } from '@/features/dashboard/pages/DashboardPage';
import { PATH } from '@/shared/lib/path';
import { CycleRoutingSetup } from '@/features/cycle/CycleRoutingSetup';

const AppRoutingSetup = () => {
  return (
    <Routes>
      <Route element={<AuthGuard requireAuth />}>
        <Route index element={<DashboardPage />} />
        <Route path='cycles/*' element={<CycleRoutingSetup />} />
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
