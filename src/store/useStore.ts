import { create } from 'zustand';
import { SessionSlice, createSessionSlice } from './auth/createSessionSlice';
import { UserSlice, createUserSlice } from './auth/createUserSlice';
import { RouteSlice, createRouteSlice } from './createRouteSlice';
import { createSelectors } from './createSelectors';
import { CycleSlice, createCycleSlice } from './statistics/createCycleStatisticsSlice';
import { ExpenseSlice, createExpenseSlice } from './statistics/createExpenseStatistics';

const useStoreBase = create<UserSlice & SessionSlice & CycleSlice & ExpenseSlice & RouteSlice>()(
  (...a) => ({
    ...createUserSlice(...a),
    ...createSessionSlice(...a),
    ...createCycleSlice(...a),
    ...createExpenseSlice(...a),
    ...createRouteSlice(...a)
  })
);

const useAppStore = createSelectors(useStoreBase);

export { useAppStore };
