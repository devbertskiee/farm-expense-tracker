import { appConfig } from '@/config/app.config';
import { REDIRECTED_URL } from '@/constants/app.constants';
import { useAppStore } from '@/store/useStore';
import { SignInCredential } from '@/types/auth';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';
import { DB, DB_ADMIN } from '../db/supabase-client';
import useQuery from './use-query';

const useAuth = () => {
  const setUsers = useAppStore.use.setUsers();
  const signedIn = useAppStore.use.signedIn();
  const token = useAppStore.use.token();
  const setCurrentUser = useAppStore.use.setCurrentUser();
  const signedInSuccess = useAppStore.use.signedInSuccess();
  const signedOutSuccess = useAppStore.use.signedOutSuccess();
  const navigate = useNavigate();
  const query = useQuery();

  const fetchAllUsers = async () => {
    const { data, error } = await DB_ADMIN.listUsers();
    if (error) {
      toast.error(error.message);
      navigate('/');
    }

    setUsers(data.users);
  };

  const handleOnAuthStateChanged = () => {
    return DB.auth.onAuthStateChange((_event, session) => {
      if (_event === 'SIGNED_IN' && session) {
        signedInSuccess(session?.access_token);
        setCurrentUser({ ...session.user, authority: ['admin'] });
      }
    });
  };

  const signIn = async ({ email, password }: SignInCredential) => {
    const initiateSignin = DB.auth.signInWithPassword({ email, password });

    toast.promise(initiateSignin, {
      success: ({ data, error }) => {
        if (error) throw error;
        if (data) {
          const session = data.session;
          signedInSuccess(session?.access_token || '');
          if (data.user) {
            setCurrentUser({
              ...data.user,
              authority: ['admin']
            });
          }

          const redirectUrl = query.get(REDIRECTED_URL);
          navigate(redirectUrl ? redirectUrl : appConfig.authenticatedEntryPath);

          return 'Authenticated';
        }
      },
      error: (error) => error.message
    });
  };

  const handleSignOut = () => {
    signedOutSuccess();
    setCurrentUser(null);
    navigate(appConfig.unAuthenticatedEntryPath);
  };

  const signOut = async () => {
    const initiateSignOut = DB.auth.signOut();

    toast.promise(initiateSignOut, {
      loading: 'Signing off..',
      success: ({ error }) => {
        if (error) {
          throw error;
        }

        handleSignOut();
        return 'Successfully logout';
      },
      error: (error: Error) => error.message
    });
  };

  return {
    fetchAllUsers,
    handleOnAuthStateChanged,
    signIn,
    signOut,
    isAuthenticated: token && signedIn
  };
};

export default useAuth;
