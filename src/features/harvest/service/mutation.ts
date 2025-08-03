import { cycleQueryOptions } from '@/features/cycle/service/queries';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { HarvestFormSchema } from '../harvestFormSchema';
import { createHarvest, deleteHarvest } from './api';

export const useCreateHarvestMutation = () => {
  const queryClient = useQueryClient();
  const queryKey = cycleQueryOptions.queryKey;

  return useMutation({
    mutationFn: (harvest: HarvestFormSchema) => createHarvest(harvest),
    meta: {
      successMessage: 'Harvest Created!'
    },
    onSuccess: async () => await queryClient.invalidateQueries({ queryKey })
  });
};

export const useDeleteHarvestMutation = () => {
  const queryClient = useQueryClient();
  const queryKey = cycleQueryOptions.queryKey;

  return useMutation({
    mutationFn: (values: { harvestId: string; cycleId: string }) =>
      deleteHarvest(values.harvestId, values.cycleId),
    meta: {
      successMessage: 'Harvest deleted!'
    },
    onSuccess: async () => await queryClient.invalidateQueries({ queryKey })
  });
};
