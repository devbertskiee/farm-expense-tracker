import { SubmitHandler, useForm } from 'react-hook-form';
import { useBoolean } from 'usehooks-ts';
import { defaultValues, newCycleFormSchema, NewCycleFormSchema } from './newCycleFormSchema';
import { zodResolver } from '@hookform/resolvers/zod';
import { NewCycleForm } from './components/NewCycleForm';
import { useAddNewCycleMutation } from './cycle-mutation';

export const NewCycle = () => {
  const { value: open, setValue: setOpen } = useBoolean();
  const { onMutateNewCycle } = useAddNewCycleMutation();
  const newFormCycle = useForm<NewCycleFormSchema>({
    defaultValues,
    resolver: zodResolver(newCycleFormSchema)
  });

  const onSubmit: SubmitHandler<NewCycleFormSchema> = async (data) => {
    onMutateNewCycle(data, {
      onSuccess: () => {
        newFormCycle.reset();
        setOpen(false);
      },
      onError: () => setOpen(true)
    });
  };

  const props = {
    form: newFormCycle,
    onSubmit,
    open,
    setOpen
  };

  return <NewCycleForm {...props} />;
};
