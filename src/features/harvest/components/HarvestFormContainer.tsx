import { CycleTable } from '@/features/cycle/service/api';
import { zodResolver } from '@hookform/resolvers/zod';
import { Dispatch, FC, SetStateAction } from 'react';
import { SubmitHandler, useForm } from 'react-hook-form';
import { defaultValues, HarvestFormSchema, harvestFormSchema } from '../harvestFormSchema';
import { useCreateHarvestMutation } from '../service/mutation';
import HarvestForm from './HarvestForm';

type HarvestFormContainerProps = {
  cycle: CycleTable;
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
};

const HarvestFormContainer: FC<HarvestFormContainerProps> = ({ cycle, setOpen }) => {
  const createHarvestMutation = useCreateHarvestMutation();

  const harvestForm = useForm({
    defaultValues: {
      ...defaultValues,
      cycleId: cycle.id,
      ownerId: cycle.ownerId
    },
    mode: 'onSubmit',
    resolver: zodResolver(harvestFormSchema)
  });

  const handleHarvestFormClose = () => {
    setOpen(false);
    harvestForm.reset();
  };

  const handleOnSubmit: SubmitHandler<HarvestFormSchema> = async (values) => {
    await createHarvestMutation.mutateAsync(values, {
      onSuccess: () => handleHarvestFormClose(),
      onError: () => setOpen(true)
    });
  };

  return <HarvestForm form={harvestForm} onSubmit={handleOnSubmit} />;
};

export default HarvestFormContainer;
