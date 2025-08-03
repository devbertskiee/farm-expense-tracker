import { cycleQueryOptions } from '@/features/cycle/service/queries';
import { expenseQueryOptions } from '@/features/expense/service/queries';
import { useAppStore } from '@/store/useStore';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { HarvestFormSchema } from '../harvestFormSchema';
import { createHarvest, deleteHarvest } from './api';

const currentUser = useAppStore.getState().currentUser;

export const useCreateHarvestMutation = () => {
  const queryClient = useQueryClient();
  const cycleQueryKey = cycleQueryOptions.queryKey;
  const expenseQueryKey = expenseQueryOptions(currentUser?.id || '');

  return useMutation({
    mutationFn: (harvest: HarvestFormSchema) => createHarvest(harvest),
    meta: {
      successMessage: 'Harvest Created!'
    },
    onSuccess: async () =>
      await queryClient.invalidateQueries({ queryKey: [cycleQueryKey, expenseQueryKey] })
  });
};

export const useDeleteHarvestMutation = () => {
  const queryClient = useQueryClient();
  const cycleQueryKey = cycleQueryOptions.queryKey;
  const expenseQueryKey = expenseQueryOptions(currentUser?.id || '');

  return useMutation({
    mutationFn: (values: { harvestId: string; cycleId: string }) =>
      deleteHarvest(values.harvestId, values.cycleId),
    meta: {
      successMessage: 'Harvest deleted!'
    },
    onSuccess: async () =>
      await queryClient.invalidateQueries({ queryKey: [cycleQueryKey, expenseQueryKey] })
  });
};
