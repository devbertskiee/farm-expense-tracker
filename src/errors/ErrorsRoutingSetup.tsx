import { Route, Routes } from 'react-router';
import Error404Page from './Error404Page';
import { Navigate } from 'react-router';

export const ErrorsRoutingSetup = () => {
  return (
    <Routes>
      <Route index element={<Error404Page />} />
      <Route path='/404' element={<Error404Page />} />
      <Route path='*' element={<Navigate to='/error/404' />} />
    </Routes>
  );
};
