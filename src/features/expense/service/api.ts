import { Enums, Tables } from '@/shared/db/database.types';
import { DB } from '@/shared/db/supabase-client';
import { QueryData } from '@supabase/supabase-js';
import { ExpenseFormSchema } from '../expenseFormSchema';

type ExpenseTable = Tables<'expense'> & {
  cycleStatus: { isHarvested: boolean; initialCapital: number };
};
type ExpenseType = Enums<'expense_type'>;

const fetchExpenseCycles = async (cycleId: string): Promise<ExpenseTable[]> => {
  const expenseWithCycleStatusQuery = DB.from('expense')
    .select('*, cycleStatus:cycleId(isHarvested, initialCapital)')
    .eq('cycleId', cycleId);

  type ExpenseWithCycleStatus = QueryData<typeof expenseWithCycleStatusQuery>;

  const { data, error, status } = await expenseWithCycleStatusQuery;

  if (error) {
    if (status === 400) {
      throw new Error('Something went wrong fetching the data');
    } else {
      throw new Error(error.message);
    }
  }

  const expenseWithStatus: ExpenseWithCycleStatus = data;

  return expenseWithStatus;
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

const updateExpense = async (expense: ExpenseFormSchema & { id: string }) => {
  const { data, error } = await DB.from('expense')
    .update({
      ...expense,
      datePurchased: expense.datePurchased.toLocaleDateString()
    })
    .eq('id', expense.id)
    .select('*');

  if (error) throw new Error(error.message);
  return data;
};
const deleteExpense = async (expenseId: string) => {
  const { data, error } = await DB.from('expense').delete().eq('id', expenseId).select();

  if (error) throw new Error(error.message);

  return data;
};

export {
  addNewExpense,
  deleteExpense,
  fetchExpenseCycles,
  updateExpense,
  type ExpenseTable,
  type ExpenseType
};
