import { CycleTable, fetchCycles } from '@/features/cycle/service/api';
import { useAppStore } from '@/store/useStore';
import { NotifyOnChangeProps, queryOptions, useQuery } from '@tanstack/react-query';

const cycleKeys = {
  all: ['cycles'] as const,
  cycleLists: () => [...cycleKeys.all, 'list'],
  cycleFilter: (filter: string) => [...cycleKeys.cycleLists(), { filter }],
  cycle: (id: string) => [...cycleKeys.cycleLists(), id] as const
};

//calling actions outside react component
const setCycles = useAppStore.getState().setCycles;

const cycleQueryOptions = queryOptions({
  queryKey: cycleKeys.cycleLists(),
  queryFn: async () => {
    const results = await fetchCycles();
    if (results) {
      setCycles(results);
    }
    return results;
  },
  gcTime: 60_000
});

const useCyclesQuery = <TData = CycleTable[]>(
  filters?: (data: CycleTable[]) => TData,
  notifyOnChangeProps?: NotifyOnChangeProps
) => {
  return useQuery({
    ...cycleQueryOptions,
    select: filters,
    notifyOnChangeProps
  });
};

const useCyclesByUserQuery = (userId: string) => {
  const filteredList = (data: CycleTable[]) => data.filter((cycle) => cycle.ownerId === userId);

  return useCyclesQuery<CycleTable[]>(filteredList, ['data']);
};

export { cycleKeys, cycleQueryOptions, useCyclesByUserQuery };
