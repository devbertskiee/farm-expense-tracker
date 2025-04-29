import { useInitializeAuth } from '@/auth';
import { AppRoutingSetup } from './AppRoutingSetup';

export const AppRouting = () => {
  //initialiaze auth state
  useInitializeAuth();

  return <AppRoutingSetup />;
};
