import { NotifyOnChangeProps, queryOptions, useQuery } from '@tanstack/react-query';
import { ExpenseTable, fetchExpenseCycles } from './api';

const expenseKeys = {
  all: ['expense'] as const,
  expenseLists: () => [...expenseKeys.all, 'list'],
  expense: (id: string) => [...expenseKeys.expenseLists(), id] as const
};

const expenseQueryOptions = (ownerId: string) =>
  queryOptions({
    queryKey: expenseKeys.expense(ownerId),
    queryFn: () => fetchExpenseCycles(ownerId),
    gcTime: 60_000
  });

const useExpenseCyclesQuery = <TData = ExpenseTable[]>(
  cycleId: string,
  filters?: (data: ExpenseTable[]) => TData,
  notifyOnChangeProps?: NotifyOnChangeProps
) => {
  return useQuery({
    ...expenseQueryOptions(cycleId),
    select: filters,
    notifyOnChangeProps
    // enabled: !!cycleId
  });
};

export { expenseKeys, expenseQueryOptions, useExpenseCyclesQuery };
