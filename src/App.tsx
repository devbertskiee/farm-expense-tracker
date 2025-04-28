import '@/App.css';
import { BrowserRouter } from 'react-router';
import { AppRouting } from '@/routing';
import { AppProvider } from '@/shared/context';
function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <AppRouting />
      </AppProvider>
    </BrowserRouter>
  );
}

export default App;
