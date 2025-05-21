import { NotifyOnChangeProps, queryOptions, useQuery } from '@tanstack/react-query';
import { CycleResponse, fetchCycles } from '@/features/cycle/service/api';

const cycleKeys = {
  all: ['cycles'] as const,
  cycleLists: () => [...cycleKeys.all, 'list'],
  cycleFilter: (filter: string) => [...cycleKeys.cycleLists(), { filter }],
  cycle: (id: string) => [...cycleKeys.cycleLists(), id] as const
};

const cycleQueryOptions = queryOptions({
  queryKey: cycleKeys.cycleLists(),
  queryFn: fetchCycles,
  gcTime: 60_000
});

const useCyclesQuery = <TData = CycleResponse[]>(
  filters?: (data: CycleResponse[]) => TData,
  notifyOnChangeProps?: NotifyOnChangeProps
) => {
  return useQuery({
    ...cycleQueryOptions,
    select: filters,
    notifyOnChangeProps
  });
};

const useCyclesByUserQuery = (userId: string) => {
  const filteredList = (data: CycleResponse[]) => data.filter((cycle) => cycle.owner_id === userId);

  return useCyclesQuery<CycleResponse[]>(filteredList, ['data']);
};

export { useCyclesByUserQuery, cycleKeys, cycleQueryOptions };
