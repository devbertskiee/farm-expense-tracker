import { create } from 'zustand';
import { CycleSlice, createCycleSlice } from './auth/createCycleStatisticsSlice';
import { ExpenseSlice, createExpenseSlice } from './auth/createExpenseStatistics';
import { SessionSlice, createSessionSlice } from './auth/createSessionSlice';
import { UserSlice, createUserSlice } from './auth/createUserSlice';
import { createSelectors } from './createSelectors';

const useStoreBase = create<UserSlice & SessionSlice & CycleSlice & ExpenseSlice>()((...a) => ({
  ...createUserSlice(...a),
  ...createSessionSlice(...a),
  ...createCycleSlice(...a),
  ...createExpenseSlice(...a)
}));

const useAppStore = createSelectors(useStoreBase);

export { useAppStore };
