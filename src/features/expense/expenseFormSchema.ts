import { z } from 'zod';

const expenseFormSchema = z.object({
  expenseName: z.string().trim().min(6),
  quantity: z.coerce.number().min(0),
  totalAmount: z.coerce.number().min(1),
  expenseType: z.enum(['other', 'feeds', 'medicine'], {
    required_error: 'Expense Type is required'
  }),
  description: z.string().trim(),
  remarks: z.string().trim().nullable(),
  datePurchased: z.date({ required_error: 'Date purchased requried' }),
  cycleId: z.string().min(1),
  ownerId: z.string().min(1)
});

type ExpenseFormSchema = z.infer<typeof expenseFormSchema>;

const defaultValues: ExpenseFormSchema = {
  expenseName: '',
  quantity: 0,
  totalAmount: 1,
  expenseType: 'feeds',
  description: '',
  remarks: '',
  datePurchased: new Date(),
  cycleId: '',
  ownerId: ''
};

export { defaultValues, expenseFormSchema, type ExpenseFormSchema };
