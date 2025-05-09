import { addNewCycle, CycleFormProps } from '@/shared/db/query/cycleQuery';
import { useMutation } from '@tanstack/react-query';
import { cycleKeys } from './cycle-queries';

const useAddNewCycleMutation = () => {
  const { mutate, isError, isPending, error } = useMutation({
    mutationFn: (data: CycleFormProps) => addNewCycle(data),
    meta: {
      invalidates: [cycleKeys.all],
      successMessage: 'New Cycle added successfully!'
    }
  });

  return {
    onMutateNewCycle: mutate,
    isMutationNewCycleError: isError,
    mutationNewCycleError: error,
    isMutationNewCyclePending: isPending
  };
};

export { useAddNewCycleMutation };
