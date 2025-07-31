import { z } from 'zod';

const harvestFormSchema = z.object({
  totalAmount: z.coerce.number().min(1),
  cycleId: z.string(),
  ownerId: z.string(),
  dateHarvested: z.date({ required_error: 'Harvest Date required' })
});

type HarvestFormSchema = z.infer<typeof harvestFormSchema>;

const defaultValues: HarvestFormSchema = {
  totalAmount: 1,
  cycleId: '',
  ownerId: '',
  dateHarvested: new Date()
};

export { defaultValues, harvestFormSchema, type HarvestFormSchema };
