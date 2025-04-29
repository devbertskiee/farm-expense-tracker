import { DB } from '@/shared/db';
import { useStore } from '@/store';
import { useEffect } from 'react';
import { useNavigate } from 'react-router';

export const useInitializeAuth = () => {
  const setSession = useStore.use.setSession();
  const setCurrentUser = useStore.use.setCurrentUser();
  const setIsAuthenticated = useStore.use.setIsAuthenticated();
  const setLoading = useStore.use.setIsLoading();
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    const getAuthData = async () => {
      const {
        data: { session }
      } = await DB.auth.getSession();
      const {
        data: { user }
      } = await DB.auth.getUser();

      //fake delay
      setTimeout(() => {
        setSession(session);
        setCurrentUser(user);
        setIsAuthenticated(!!session);
        setLoading(false);
      }, 1000);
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
  }, [navigate]);
};
