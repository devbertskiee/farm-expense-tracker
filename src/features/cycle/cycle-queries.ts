import { useQuery } from '@tanstack/react-query';
import { Cycle, fetchCycles } from '../../shared/db/query/cycleQuery';

const cycleKeys = {
  all: ['cycles'] as const
};

export const useCyclesQuery = (
  select?: (data: Cycle[]) => Array<Cycle> | Cycle | number | string | undefined
) => {
  const { data, error, isError, isPending } = useQuery({
    queryKey: cycleKeys.all,
    queryFn: fetchCycles,
    select: select
  });

  return {
    cyclesData: data,
    cycleError: error,
    hasCycleError: isError,
    isCyclePending: isPending
  };
};

export const useCyclesCountQuery = () => useCyclesQuery((data) => data.length);

export { cycleKeys };
