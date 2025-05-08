import { SubmitHandler, useForm } from 'react-hook-form';
import { useBoolean } from 'usehooks-ts';
import { defaultValues, newCycleFormSchema, NewCycleFormSchema } from './newCycleFormSchema';
import { zodResolver } from '@hookform/resolvers/zod';
import { NewCycleForm } from './components/NewCycleForm';

export const NewCycle = () => {
  const { value: open, setValue: setOpen } = useBoolean();

  const newFormCycle = useForm<NewCycleFormSchema>({
    defaultValues,
    resolver: zodResolver(newCycleFormSchema)
  });

  const onSubmit: SubmitHandler<NewCycleFormSchema> = async (value) => {
    console.log(value);
    // setOpen(false);
  };

  return <NewCycleForm form={newFormCycle} onSubmit={onSubmit} open={open} setOpen={setOpen} />;
};
