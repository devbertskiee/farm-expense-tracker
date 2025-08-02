import { NotifyOnChangeProps, queryOptions, useQuery } from '@tanstack/react-query';
import { fetchHarvestList, HarvestTable } from './api';

const harvestKeys = {
  all: ['harvest'] as const,
  harvestLists: () => [...harvestKeys.all, 'list'],
  harvest: (id: string) => [...harvestKeys.harvestLists(), id]
};

const harvestQueryOptions = (harvestId: string) => {
  return queryOptions({
    queryKey: harvestKeys.harvest(harvestId),
    queryFn: () => fetchHarvestList({ key: 'harvest', harvestId }),
    gcTime: 60_000
  });
};

const useHarvestQuery = <TData = HarvestTable[]>(
  harvestId: string,
  filters?: (data: HarvestTable[]) => TData,
  notifyOnChangeProps?: NotifyOnChangeProps
) => {
  return useQuery({
    ...harvestQueryOptions(harvestId),
    select: filters,
    notifyOnChangeProps
  });
};

export { harvestKeys, harvestQueryOptions, useHarvestQuery };
