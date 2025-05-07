import { useNavigate } from 'react-router';
import { useStore } from '@/store/useStore';

const DashboardPage = () => {
  const logout = useStore.use.logout();
  const navigate = useNavigate();
  return (
    <div className='w-full'>
      <h1>DashboardPage</h1>
    </div>
  );
};

export { DashboardPage };
