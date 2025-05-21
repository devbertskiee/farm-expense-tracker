import { fetchAllUsers } from '@/shared/db/query/authQuery';
import { DB } from '@/shared/db/supabase-client';
import { sleep } from '@/shared/lib/utils';
import { useStore } from '@/store/useStore';
import { useEffect } from 'react';

export const useInitializeAuth = () => {
  const setSession = useStore.use.setSession();
  const setCurrentUser = useStore.use.setCurrentUser();
  const setIsAuthenticated = useStore.use.setIsAuthenticated();
  const setLoading = useStore.use.setIsLoading();
  const setUsersList = useStore.use.setUsersList();

  useEffect(() => {
    setLoading(true);
    const getAuthData = async () => {
      const allUsers = await fetchAllUsers();

      const {
        data: { session }
      } = await DB.auth.getSession();
      const {
        data: { user }
      } = await DB.auth.getUser();

      //fake delay
      await sleep(1000);
      setUsersList(allUsers);
      setSession(session);
      setCurrentUser(user);
      setIsAuthenticated(!!session);
      setLoading(false);
    };

    // call
    getAuthData();

    const {
      data: { subscription }
    } = DB.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setIsAuthenticated(!!session);
    });

    return () => subscription.unsubscribe();
  }, []);
};
