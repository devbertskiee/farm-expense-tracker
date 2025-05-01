import { StateCreator } from 'zustand';
import { DB } from '@/shared/db';
import { Session, User } from '@supabase/supabase-js';
import { PATH, sleep } from '@/shared/lib';
import { toast } from 'sonner';

//define slice

export interface AuthSlice {
  session: Session | null;
  currentUser: User | null;
  isAuthenticated: boolean;
  loading: boolean;

  setSession: (session: Session | null) => void;
  setCurrentUser: (currentUser: User | null) => void;
  setIsAuthenticated: (isAuthenticated: boolean) => void;
  setIsLoading: (loading: boolean) => void;

  authenticate: (email: string, password: string, navigate: (to: string) => void) => Promise<void>;
  logout: (navigate: (to: string) => void) => Promise<void>;
}

export const createAuthSlice: StateCreator<AuthSlice, [], [], AuthSlice> = (set) => ({
  session: null,
  currentUser: null,
  isAuthenticated: false,
  loading: true,
  authLoading: false,
  setSession: (session) => set({ session }),
  setCurrentUser: (currentUser) => set({ currentUser }),
  setIsAuthenticated: (isAuthenticated) => set({ isAuthenticated }),
  setIsLoading: (loading) => set({ loading }),
  authenticate: async (email, password, navigate) => {
    // const {
    //   data: { session, user },
    //   error: authError
    // } = await DB.auth.signInWithPassword({ email, password });
    // if (authError) {
    //   set({ error: toError(authError.message) });
    // } else {
    //   set({ currentUser: user, session, isAuthenticated: !!session });
    //   navigate(PATH.toDashboard());
    // }
    const initiateSignin = DB.auth.signInWithPassword({ email, password });

    toast.promise(initiateSignin, {
      loading: 'Authenticating...',
      success: async ({ data: { session, user }, error }) => {
        await sleep(1000);
        if (error) {
          throw new Error(error.message);
        } else {
          set({ currentUser: user, session, isAuthenticated: !!session });
          return 'Authenticated';
        }
      },
      error: (error: Error) => {
        return error.message;
      },
      onDismiss: () => navigate(PATH.toDashboard())
    });
  },
  logout: async (navigate) => {
    const initiateLogout = DB.auth.signOut();

    toast.promise(initiateLogout, {
      loading: 'Logging off..',
      success: ({ error }) => {
        if (error) {
          throw new Error(error.message);
        }
        return 'Successfully logout';
      },
      error: (error: Error) => {
        return error.message;
      },
      onDismiss: () => navigate('/auth/login')
    });
  }
});
