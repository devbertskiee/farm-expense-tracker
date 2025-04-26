import { AuthRoutingSetup } from '@/auth/AuthRoutingSetup';
import { RequiredAuth } from '@/auth/RequiredAuth';
import { ErrorsRoutingSetup } from '@/errors/ErrorsRoutingSetup';
import DashboardPage from '@/pages/dashboard/DashboardPage';
import { Navigate, Route, Routes } from 'react-router';

const AppRoutingSetup = () => {
  return (
    <Routes>
      <Route element={<RequiredAuth />}>
        <Route path='/' element={<DashboardPage />} />
      </Route>
      <Route path='error/*' element={<ErrorsRoutingSetup />} />
      <Route path='auth/*' element={<AuthRoutingSetup />} />
      <Route path='*' element={<Navigate to='/error/404' />} />
    </Routes>
  );
};

export { AppRoutingSetup };
