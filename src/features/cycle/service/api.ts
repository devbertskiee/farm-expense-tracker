import { Tables } from '@/shared/db/database.types';
import { DB } from '@/shared/db/supabase-client';
import { CycleFormSchema } from '../cycleFormSchema';

type CycleTable = Tables<'cycle'>;

const fetchCycles = async (): Promise<CycleTable[]> => {
  const { data, error } = await DB.from('cycle').select('*');

  if (error) throw new Error(error.message);
  return data;
};

const addNewCycle = async (cycle: CycleFormSchema) => {
  const { data, error } = await DB.from('cycle')
    .insert({
      ...cycle,
      datePurchased: cycle.datePurchased.toLocaleDateString()
    })
    .select('*');
  if (error) throw new Error(error.message);
  return data;
};

const updateCycle = async (cycle: CycleFormSchema & { id: string }) => {
  const { data, error } = await DB.from('cycle')
    .update({
      ...cycle,
      datePurchased: cycle.datePurchased.toLocaleDateString()
    })
    .eq('id', cycle.id)
    .select('*');

  if (error) {
    throw new Error(error.message);
  }

  return data;
};

const deleteCycle = async (cycleId: string) => {
  const { data, error, status } = await DB.from('cycle').delete().eq('id', cycleId);

  if (error) {
    if (status === 409) {
      throw new Error('Error: This cycle contains expenses. Delete expenses first!');
    } else {
      throw new Error(error.message);
    }
  }

  return data;
};

export { addNewCycle, deleteCycle, fetchCycles, updateCycle, type CycleTable };
