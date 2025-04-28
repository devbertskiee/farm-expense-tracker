/* eslint-disable @typescript-eslint/no-explicit-any */
import { Session, User } from '@supabase/supabase-js';
import { createContext, FC, PropsWithChildren, useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { DB } from '@/shared/db';

interface IAuthContextProps {
  session: Session | null;
  user: User | null;
  loading: boolean;
  isAuthenticated: boolean;
  authLoading: boolean;
  error: string | null;
  authenticate: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<IAuthContextProps | undefined>(undefined);

const AuthContextProvider: FC<PropsWithChildren> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    const getSession = async () => {
      const {
        data: { session: currentSession }
      } = await DB.auth.getSession();
      setTimeout(() => {
        setSession(currentSession);
        setIsAuthenticated(!!currentSession);
        setLoading(false);
      }, 1000);
    };

    //get the session
    getSession();

    const {
      data: { subscription }
    } = DB.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setIsAuthenticated(!!session);
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  const authenticate = async (email: string, password: string) => {
    setAuthLoading(true);
    setError(null);

    try {
      const {
        data: { session: currentSession, user: currentUser },
        error: authError
      } = await DB.auth.signInWithPassword({ email, password });
      if (authError) {
        setError(authError.message);
      } else {
        setUser(currentUser);
        setSession(currentSession);
        navigate('/');
      }
    } catch (error: any) {
      setError(error.message);
    } finally {
      setAuthLoading(false);
    }
  };

  const logout = async () => {
    setAuthLoading(true);
    setError(null);

    try {
      const { error: authError } = await DB.auth.signOut();
      if (authError) {
        setError(authError.message);
      } else {
        setSession(null);
        setUser(null);
        setIsAuthenticated(false);
        navigate('/auth/login');
      }
    } catch (error: any) {
      setError(error.message);
    } finally {
      setAuthLoading(false);
    }
  };

  const authContextValue: IAuthContextProps = {
    session,
    user,
    loading,
    authLoading,
    isAuthenticated,
    error,
    authenticate,
    logout
  };

  return <AuthContext.Provider value={authContextValue}>{children}</AuthContext.Provider>;
};

const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be inside the AuthContext provider');
  }

  return context;
};

export { AuthContextProvider, useAuth };
