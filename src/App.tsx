import { BrowserRouter } from 'react-router';
import { AppRouting } from '@/routing/AppRouting';
import { Toaster } from '@/shared/components/ui';
import AppQueryClient from '@/shared/context/AppQueryClient';

function App() {
  return (
    <BrowserRouter>
      <AppQueryClient>
        <AppRouting />
      </AppQueryClient>
      <Toaster duration={1000} position='bottom-center' richColors />
    </BrowserRouter>
  );
}

export default App;
