import { Enums, Tables } from '@/shared/db/database.types';
import { DB } from '@/shared/db/supabase-client';
import { ExpenseFormSchema } from '../expenseFormSchema';

type ExpenseTable = Tables<'expense'>;
type ExpenseType = Enums<'expense_type'>;

const fetchExpenseCycles = async (cycleId: string): Promise<ExpenseTable[]> => {
  const { data, error } = await DB.from('expense').select('*').eq('cycleId', cycleId);

  if (error) throw new Error(error.message);

  return data;
};

const addNewExpense = async (expense: ExpenseFormSchema) => {
  const { data, error } = await DB.from('expense')
    .insert({
      ...expense,
      datePurchased: expense.datePurchased.toLocaleDateString()
    })
    .select('*');

  if (error) throw new Error(error.message);

  return data;
};

export { addNewExpense, fetchExpenseCycles, type ExpenseTable, type ExpenseType };
