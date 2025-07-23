import { User } from '@supabase/supabase-js';
import { StateCreator } from 'zustand';

//define slice

type CurrentUser =
  | (User & {
      authority: string[];
    })
  | null;

export interface UserSlice {
  users: User[];
  currentUser: CurrentUser;
  setUsers: (users: User[]) => void;
  setCurrentUser: (user: CurrentUser) => void;
}

export const createUserSlice: StateCreator<UserSlice, [], [], UserSlice> = (set) => ({
  users: [],
  currentUser: null,
  setUsers: (users: User[]) => set({ users }),
  setCurrentUser: (user: CurrentUser) => set({ currentUser: user })
  // session: null,
  // currentUser: null,
  // isAuthenticated: false,
  // loading: true,
  // authLoading: false,
  // usersList: [],
  // setSession: (session) => set({ session }),
  // setCurrentUser: (currentUser) => set({ currentUser }),
  // setIsAuthenticated: (isAuthenticated) => set({ isAuthenticated }),
  // setIsLoading: (loading) => set({ loading }),
  // setUsersList: (usersList) => set({ usersList }),
  // authenticate: async (email, password) => {
  //   const initiateSignin = DB.auth.signInWithPassword({ email, password });

  //   toast.promise(initiateSignin, {
  //     success: async ({ data: { session, user }, error }) => {
  //       if (error) {
  //         throw error;
  //       }
  //       set({ currentUser: user, session, isAuthenticated: !!session });
  //       return 'Authenticated';
  //     },
  //     error: (error: Error) => {
  //       return error.message;
  //     },
  //     onDismiss: async () => {
  //       set({ loading: true });
  //     }
  //   });
  // },
  // logout: async () => {
  //   const initiateLogout = DB.auth.signOut();

  //   toast.promise(initiateLogout, {
  //     loading: 'Logging off..',
  //     success: ({ error }) => {
  //       if (error) {
  //         throw error;
  //       }
  //       return 'Successfully logout';
  //     },
  //     error: (error: Error) => {
  //       return error.message;
  //     }
  //   });
  // }
});
