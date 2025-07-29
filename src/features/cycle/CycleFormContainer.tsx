import { CycleForm } from '@/features/cycle/components/CycleForm';
import { useAddNewCycleMutation, useUpdateCycleMutation } from '@/features/cycle/service/mutation';
import { useAppStore } from '@/store/useStore';
import { zodResolver } from '@hookform/resolvers/zod';
import { Dispatch, FC, SetStateAction } from 'react';
import { SubmitHandler, useForm } from 'react-hook-form';
import { cycleFormSchema, CycleFormSchema, defaultValues } from './cycleFormSchema';
import { CycleTable } from './service/api';

type CycleFormContainerProps = {
  cycle?: CycleTable;
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
};

export const CycleFormContainer: FC<CycleFormContainerProps> = ({ cycle, setOpen }) => {
  const isEditing = !!cycle;
  const addNewCycleMutation = useAddNewCycleMutation();
  const updateCycleMutation = useUpdateCycleMutation();
  const allUsers = useAppStore.use.users();
  const currentUser = useAppStore.use.currentUser();

  const newFormCycle = useForm<CycleFormSchema>({
    resolver: zodResolver(cycleFormSchema),
    mode: 'onSubmit',
    defaultValues: isEditing
      ? {
          cycleName: cycle.cycleName,
          initialCapital: cycle.initialCapital,
          isHarvested: cycle.isHarvested,
          numberOfHeads: cycle.numberOfHeads,
          ownerId: cycle.ownerId,
          datePurchased: new Date(cycle.datePurchased!)
        }
      : {
          ...defaultValues,
          ownerId: allUsers.find((user) => user.id === currentUser?.id)?.id
        }
  });

  const handleFormCloseReset = () => {
    setOpen(false);
    newFormCycle.reset();
  };

  const onSubmit: SubmitHandler<CycleFormSchema> = async (data) => {
    if (isEditing) {
      await updateCycleMutation.mutateAsync(
        { ...data, id: cycle.id! },
        {
          onSuccess: handleFormCloseReset,
          onError: () => setOpen(true)
        }
      );
    } else {
      await addNewCycleMutation.mutateAsync(data, {
        onSuccess: handleFormCloseReset,
        onError: () => setOpen(true)
      });
    }
  };

  const props = {
    form: newFormCycle,
    onSubmit,
    isEditing
  };

  return <CycleForm {...props} />;
};
