import { StateCreator } from 'zustand';
import { DB } from '@/shared/db/supabase-client';
import { Session, User } from '@supabase/supabase-js';
import { toast } from 'sonner';
import { CustomUser } from '@/shared/db/query/authQuery';

//define slice

export interface AuthSlice {
  session: Session | null;
  currentUser: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  usersList: CustomUser[];
  setSession: (session: Session | null) => void;
  setCurrentUser: (currentUser: User | null) => void;
  setIsAuthenticated: (isAuthenticated: boolean) => void;
  setIsLoading: (loading: boolean) => void;
  setUsersList: (users: CustomUser[]) => void;
  authenticate: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

export const createAuthSlice: StateCreator<AuthSlice, [], [], AuthSlice> = (set) => ({
  session: null,
  currentUser: null,
  isAuthenticated: false,
  loading: true,
  authLoading: false,
  usersList: [],
  setSession: (session) => set({ session }),
  setCurrentUser: (currentUser) => set({ currentUser }),
  setIsAuthenticated: (isAuthenticated) => set({ isAuthenticated }),
  setIsLoading: (loading) => set({ loading }),
  setUsersList: (usersList) => set({ usersList }),
  authenticate: async (email, password) => {
    const initiateSignin = DB.auth.signInWithPassword({ email, password });

    toast.promise(initiateSignin, {
      success: async ({ data: { session, user }, error }) => {
        if (error) {
          throw error;
        }
        set({ currentUser: user, session, isAuthenticated: !!session });
        return 'Authenticated';
      },
      error: (error: Error) => {
        return error.message;
      },
      onDismiss: async () => {
        set({ loading: true });
      }
    });
  },
  logout: async () => {
    const initiateLogout = DB.auth.signOut();

    toast.promise(initiateLogout, {
      loading: 'Logging off..',
      success: ({ error }) => {
        if (error) {
          throw error;
        }
        return 'Successfully logout';
      },
      error: (error: Error) => {
        return error.message;
      }
    });
  }
});
