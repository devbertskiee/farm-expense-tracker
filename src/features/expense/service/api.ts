import { Enums, Tables } from '@/shared/db/database.types';
import { DB } from '@/shared/db/supabase-client';

type ExpenseTable = Tables<'expense'>;
type ExpenseType = Enums<'expense_type'>;

const fetchExpenseCycles = async (cycleId: string): Promise<ExpenseTable[]> => {
  const { data, error } = await DB.from('expense').select('*').eq('cycleId', cycleId);

  if (error) throw new Error(error.message);

  return data;
};

export { fetchExpenseCycles, type ExpenseTable, type ExpenseType };
