import { Button } from '@/shared/components';
import { useStore } from '@/store';
import { useNavigate } from 'react-router';

const DashboardPage = () => {
  const logout = useStore.use.logout();
  const authLoading = useStore.use.authLoading();
  const navigate = useNavigate();
  return (
    <div className='w-full'>
      <h1>DashboardPage</h1>
    </div>
  );
};

export { DashboardPage };
