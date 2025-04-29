/* eslint-disable @typescript-eslint/no-explicit-any */
import { StateCreator } from 'zustand';
import { DB } from '@/shared/db';
import { Session, User } from '@supabase/supabase-js';
import { PATH } from '@/shared/lib';

//define slice

export interface AuthSlice {
  session: Session | null;
  currentUser: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  authLoading: boolean;
  error: string | null;
  setSession: (session: Session | null) => void;
  setCurrentUser: (currentUser: User | null) => void;
  setIsAuthenticated: (isAuthenticated: boolean) => void;
  setIsLoading: (loading: boolean) => void;
  setAuthLoading: (authLoading: boolean) => void;
  setError: (error: string | null) => void;
  authenticate: (email: string, password: string, navigate: (to: string) => void) => Promise<void>;
  logout: (navigate: (to: string) => void) => Promise<void>;
}

export const createAuthSlice: StateCreator<AuthSlice, [], [], AuthSlice> = (set) => ({
  session: null,
  currentUser: null,
  isAuthenticated: false,
  loading: true,
  authLoading: false,
  error: null,
  setSession: (session) => set({ session }),
  setCurrentUser: (currentUser) => set({ currentUser }),
  setIsAuthenticated: (isAuthenticated) => set({ isAuthenticated }),
  setIsLoading: (loading) => set({ loading }),
  setAuthLoading: (authLoading) => set({ authLoading }),
  setError: (error) => set({ error }),
  authenticate: async (email, password, navigate) => {
    set({ authLoading: true, error: null });

    try {
      const {
        data: { session, user },
        error: authError
      } = await DB.auth.signInWithPassword({ email, password });
      if (authError) {
        set({ error: authError.message });
      } else {
        set({ currentUser: user, session, isAuthenticated: !!session });
        navigate(PATH.toDashboard());
      }
    } catch (error: any) {
      set({ error: error.message });
    } finally {
      set({ authLoading: false });
    }
  },
  logout: async (navigate) => {
    set({ authLoading: true, error: null });

    try {
      const { error: authError } = await DB.auth.signOut();
      if (authError) {
        set({ error: authError.message });
      } else {
        set({ session: null, currentUser: null });
        navigate(PATH.toLogin());
      }
    } catch (error: any) {
      set({ error: error.message });
    } finally {
      set({ authLoading: false });
    }
  }
});
