import '@/App.css';
import { BrowserRouter } from 'react-router';
import { AppRouting } from '@/routing';
import { Toaster } from '@/shared/components';
function App() {
  return (
    <BrowserRouter>
      <AppRouting />
      <Toaster duration={1000} position='bottom-center' richColors />
    </BrowserRouter>
  );
}

export default App;
