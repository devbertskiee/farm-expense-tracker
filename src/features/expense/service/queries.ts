import { fetchHarvestList } from '@/features/harvest/service/api';
import { useAppStore } from '@/store/useStore';
import { NotifyOnChangeProps, queryOptions, useQuery } from '@tanstack/react-query';
import { ExpenseTable, fetchExpenseCycles } from './api';

const expenseKeys = {
  all: ['expense'] as const,
  expenseLists: () => [...expenseKeys.all, 'list'],
  expense: (id: string) => [...expenseKeys.expenseLists(), id] as const
};

const setExpense = useAppStore.getState().setExpense;

const expenseQueryOptions = (ownerId: string) =>
  queryOptions({
    queryKey: expenseKeys.expense(ownerId),
    queryFn: async () => {
      const results = await fetchExpenseCycles(ownerId);

      if (results.length > 0) {
        const harvest = await fetchHarvestList({
          key: 'cycle',
          cycleId: results[0].cycleId || ''
        });

        setExpense(results, harvest);
      }
      return results;
    },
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
