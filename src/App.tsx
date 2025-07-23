import { Toaster } from '@/shared/components/ui';
import AppQueryClient from '@/shared/context/AppQueryClient';
import Layout from '@/shared/layout/Layout';
import { BrowserRouter } from 'react-router';

function App() {
  return (
    <BrowserRouter>
      <AppQueryClient>
        <Layout />
      </AppQueryClient>
      <Toaster duration={1000} position='bottom-center' />
    </BrowserRouter>
  );
}

export default App;
