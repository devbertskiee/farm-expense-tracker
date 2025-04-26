import '@/App.css';
import { BrowserRouter } from 'react-router';
import { AppRoutingSetup } from '@/routing/AppRoutingSetup';

function App() {
  return (
    <BrowserRouter>
      <AppRoutingSetup />
    </BrowserRouter>
  );
}

export default App;
