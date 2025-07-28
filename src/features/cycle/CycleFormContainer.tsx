import { CycleForm } from '@/features/cycle/components/CycleForm';
import { CycleResponse } from '@/features/cycle/service/api';
import { useAddNewCycleMutation, useUpdateCycleMutation } from '@/features/cycle/service/mutation';
import { useAppStore } from '@/store/useStore';
import { zodResolver } from '@hookform/resolvers/zod';
import { Dispatch, FC, SetStateAction } from 'react';
import { SubmitHandler, useForm } from 'react-hook-form';
import { cycleFormSchema, CycleFormSchema, defaultValues } from './cycleFormSchema';

type CycleFormContainerProps = {
  cycle?: CycleResponse;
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
          cycle_name: cycle.cycle_name,
          initial_capital: cycle.initial_capital,
          is_harvested: cycle.is_harvested,
          number_of_heads: cycle.number_of_heads,
          owner_id: cycle.owner_id,
          purchased_date: new Date(cycle.purchased_date!)
        }
      : {
          ...defaultValues,
          owner_id: allUsers.find((user) => user.id === currentUser?.id)?.id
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
