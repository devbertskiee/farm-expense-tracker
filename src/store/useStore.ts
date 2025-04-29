import { create } from 'zustand';
import { AuthSlice, createAuthSlice } from './createAuthSlice';
import { createSelectors } from './createSelectors';

const useStoreBase = create<AuthSlice>()((...a) => ({
  ...createAuthSlice(...a)
}));

const useStore = createSelectors(useStoreBase);

export { useStore };
