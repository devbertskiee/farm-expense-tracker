import { useInitializeAuth } from '@/auth/useInitializeAuth';
import { AppRoutingSetup } from './AppRoutingSetup';

export const AppRouting = () => {
  //initialiaze auth state
  useInitializeAuth();

  return <AppRoutingSetup />;
};
