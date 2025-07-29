import { z } from 'zod';

const cycleFormSchema = z.object({
  cycleName: z.string().trim().min(6),
  numberOfHeads: z.coerce.number().min(1),
  initialCapital: z.coerce.number().min(1),
  datePurchased: z.date({ required_error: 'Date purchased required' }),
  ownerId: z.string({ required_error: 'Please select owner' }).min(1),
  isHarvested: z.boolean()
});

type CycleFormSchema = z.infer<typeof cycleFormSchema>;

const defaultValues: CycleFormSchema = {
  cycleName: '',
  numberOfHeads: 1,
  initialCapital: 1,
  datePurchased: new Date(),
  isHarvested: false,
  ownerId: ''
};

export { cycleFormSchema, defaultValues, type CycleFormSchema };
