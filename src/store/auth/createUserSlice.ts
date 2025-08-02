import { User } from '@supabase/supabase-js';
import { StateCreator } from 'zustand';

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
});
