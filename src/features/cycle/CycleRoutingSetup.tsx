import { Navigate, Route, Routes } from 'react-router';
import { CycleDashboard } from './CycleDashboard';

export const CycleRoutingSetup = () => {
  return (
    <Routes>
      <Route index element={<CycleDashboard />} />
      <Route path='*' element={<Navigate to='/error/404' />} />
    </Routes>
  );
};
