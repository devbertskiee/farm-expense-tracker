import { StateCreator } from 'zustand';

export interface SessionSlice {
  signedIn: boolean;
  token: string | null;
  signedInSuccess: (token: string) => void;
  signedOutSuccess: () => void;
}

export const createSessionSlice: StateCreator<SessionSlice, [], [], SessionSlice> = (set) => ({
  signedIn: false,
  token: null,
  signedInSuccess: (token: string) => {
    set({ signedIn: true, token });
  },
  signedOutSuccess: () => set({ token: null, signedIn: false })
});
