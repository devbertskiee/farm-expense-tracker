import { Button } from '@/shared/components';
import { useStore } from '@/store';
import { useNavigate } from 'react-router';

const DashboardPage = () => {
  const logout = useStore.use.logout();
  const authLoading = useStore.use.authLoading();
  const navigate = useNavigate();
  return (
    <div>
      Dashboard Page
      {authLoading && <p>Loading...</p>}
      <Button disabled={authLoading} onClick={() => logout(navigate)}>
        Logout
      </Button>
    </div>
  );
};

export { DashboardPage };
