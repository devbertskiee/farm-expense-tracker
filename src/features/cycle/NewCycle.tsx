/* eslint-disable @typescript-eslint/no-explicit-any */
import { useAppForm } from '@/shared/hooks';
import { NewCycleForm } from './components/NewCycleForm';
import { useBoolean } from 'usehooks-ts';
import * as z from 'zod';
import { FormEvent } from 'react';

const newCycleFormSchema = z.object({
  cycle_name: z.string().trim(),
  number_of_heads: z.number().min(1, 'Number of heads should be atleast 1'),
  initial_capital: z.number().min(1),
  purchased_date: z.string().datetime().optional(),
  is_harvested: z.boolean().default(false).optional()
});

const requiredSchema = newCycleFormSchema.required({
  cycle_name: true,
  number_of_heads: true,
  initial_capital: true
});

type NewCycleFormType = z.infer<typeof requiredSchema>;

export const defaultCycleForm: NewCycleFormType = {
  cycle_name: '',
  number_of_heads: 1,
  initial_capital: 1
};

export const NewCycle = () => {
  const { value: open, setValue: setOpen } = useBoolean();
  const newCycleForm = useAppForm({
    defaultValues: defaultCycleForm,
    validators: {
      onSubmit: ({ formApi }) => {
        const errors = formApi.parseValuesWithSchema(requiredSchema);
        if (errors) return errors;

        return undefined;
      }
    }
    // onSubmit: ({ value }) => {
    //   console.log(value);
    // }
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    newCycleForm.handleSubmit();
  };

  return (
    <NewCycleForm
      form={newCycleForm as any}
      onSubmit={handleSubmit}
      open={open}
      setOpen={setOpen}
    />
  );
};
