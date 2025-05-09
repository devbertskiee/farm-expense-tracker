import { useQuery } from '@tanstack/react-query';
import { fetchCycles } from '../../shared/db/query/cycleQuery';

const cycleKeys = {
  all: ['cycles'] as const
};

export const useCyclesQuery = () => {
  const { data, error, isError, isPending } = useQuery({
    queryKey: cycleKeys.all,
    queryFn: fetchCycles
  });

  return {
    cyclesData: data,
    cycleError: error,
    hasCycleError: isError,
    isCyclePending: isPending
  };
};

// export const useCyclesCountQuery = () => useCyclesQuery((data) => data.length);

export { cycleKeys };
