import '@/App.css';
import { BrowserRouter } from 'react-router';
import { AppRouting } from '@/routing';
import { Toaster } from '@/shared/components';
import AppQueryClient from './shared/context/AppQueryClient';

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
