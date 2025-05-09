import { Tables } from '@/shared/db/database.types';
import { DB } from '@/shared/db/supabase-client';

export type Cycle = Tables<'cycle'>;

export type CycleResponse = Cycle & {
  users: Omit<Tables<'users'>, 'id'>;
};

export type CycleFormProps = Omit<Cycle, 'id' | 'created_at' | 'purchased_date'>;

export const fetchCycles = async (): Promise<CycleResponse[]> => {
  const { data, error } = await DB.from('cycle').select(`*, users(email)`);

  if (error) throw new Error(error.message);
  return data;
};

export const addNewCycle = async (cycle: CycleFormProps) => {
  const { data, error } = await DB.from('cycle').insert(cycle).select();
  if (error) throw new Error(error.message);
  return data;
};
