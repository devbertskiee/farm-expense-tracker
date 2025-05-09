import { z } from 'zod';

const newCycleFormSchema = z.object({
  cycle_name: z.string().trim().min(6),
  number_of_heads: z.coerce.number().min(1),
  initial_capital: z.coerce.number().min(1),
  purchased_date: z.date({ required_error: 'Date purchased required' }),
  owner_id: z.string({ required_error: 'Please select owner' }).min(1),
  is_harvested: z.boolean()
});

type NewCycleFormSchema = z.infer<typeof newCycleFormSchema>;

const defaultValues: NewCycleFormSchema = {
  cycle_name: '',
  number_of_heads: 1,
  initial_capital: 1,
  purchased_date: new Date(),
  is_harvested: false,
  owner_id: ''
};

export { newCycleFormSchema, defaultValues, type NewCycleFormSchema };
