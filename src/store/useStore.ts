import { create } from 'zustand';
import { SessionSlice, createSessionSlice } from './auth/createSessionSlice';
import { UserSlice, createUserSlice } from './auth/createUserSlice';
import { createSelectors } from './createSelectors';

const useStoreBase = create<UserSlice & SessionSlice>()((...a) => ({
  ...createUserSlice(...a),
  ...createSessionSlice(...a)
}));

const useAppStore = createSelectors(useStoreBase);

export { useAppStore };
