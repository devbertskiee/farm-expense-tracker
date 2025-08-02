import { addNewCycle, CycleTable, deleteCycle, updateCycle } from '@/features/cycle/service/api';
import { cycleQueryOptions } from '@/features/cycle/service/queries';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { CycleFormSchema } from '../cycleFormSchema';

const useAddNewCycleMutation = () => {
  const queryClient = useQueryClient();
  const queryKey = cycleQueryOptions.queryKey;
  return useMutation({
    mutationFn: (data: CycleFormSchema) => addNewCycle(data),
    meta: {
      successMessage: 'New Cycle added successfully!'
    },
    onMutate: async (newCycle) => {
      await queryClient.cancelQueries({ queryKey });

      const previousData = queryClient.getQueryData(queryKey);

      queryClient.setQueryData(queryKey, (oldData) => {
        return oldData
          ? [
              ...oldData,
              {
                ...newCycle,
                id: '',
                harvestId: '',
                harvest: null,
                created_at: '',
                expense: [{ totalExpenseCount: 0 }],
                datePurchased: newCycle.datePurchased.toLocaleDateString()
              }
            ]
          : oldData;
      });

      return { previousData };
    },
    onError: (_, __, ctx) => {
      queryClient.setQueryData(queryKey, ctx?.previousData);
    },
    onSettled: async () => {
      return await queryClient.invalidateQueries({ queryKey });
    }
  });
};

const useUpdateCycleMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (cycle: CycleFormSchema & { id: string }) => updateCycle(cycle),
    meta: {
      successMessage: 'Cycle updated successfully!'
    },
    onMutate: async (updatedDataCycle) => {
      const queryKey = cycleQueryOptions.queryKey;
      await queryClient.cancelQueries({ queryKey });

      const existingCycleCache = queryClient.getQueryData<CycleTable[]>(queryKey);

      if (existingCycleCache) {
        queryClient.setQueryData(queryKey, (oldData) => {
          return oldData?.map((cycle) => {
            if (cycle.id === updatedDataCycle.id) {
              return {
                ...cycle,
                ...updatedDataCycle,
                datePurchased: updatedDataCycle.datePurchased.toLocaleDateString()
              };
            }

            return cycle;
          });
        });
      }

      return { existingCycleCache, updatedDataCycle };
    },
    onError: (_, __, ctx) => {
      if (ctx) {
        queryClient.setQueryData(cycleQueryOptions.queryKey, ctx?.existingCycleCache);
      }
    },
    onSettled: async () => {
      return await queryClient.invalidateQueries({
        queryKey: cycleQueryOptions.queryKey
      });
    }
  });
};

const useDeleteCycleMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (cycleId: string) => deleteCycle(cycleId),
    meta: {
      successMessage: 'Cycle deleted!'
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: cycleQueryOptions.queryKey });
    }
  });
};

export { useAddNewCycleMutation, useDeleteCycleMutation, useUpdateCycleMutation };
