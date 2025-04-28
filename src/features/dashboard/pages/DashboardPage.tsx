import { Button } from '@/shared/components';
import { useAuth } from '@/shared/context';
import React from 'react';

const DashboardPage = () => {
  const { logout, authLoading } = useAuth();
  return (
    <div>
      Dashboard Page
      {authLoading && <p>Loading...</p>}
      <Button disabled={authLoading} onClick={logout}>
        Logout
      </Button>
    </div>
  );
};

export { DashboardPage };
