import { Tables } from '@/shared/db/database.types';
import { DB } from '@/shared/db/supabase-client';
import { CycleFormSchema } from '../cycleFormSchema';

type Cycle = Tables<'cycle'>;

type CycleResponse = Partial<
  Cycle & {
    users: Pick<Tables<'users'>, 'email'>;
  }
>;

type CycleFormProps = Omit<Cycle, 'id' | 'created_at' | 'purchased_date'>;

const fetchCycles = async (): Promise<CycleResponse[]> => {
  const { data, error } = await DB.from('cycle').select(`*, users(email)`);

  if (error) throw new Error(error.message);
  return data;
};

const addNewCycle = async (cycle: CycleFormSchema) => {
  const { data, error } = await DB.from('cycle')
    .insert({
      ...cycle,
      purchased_date: cycle.purchased_date.toLocaleDateString()
    })
    .select(`*, users(email)`);
  if (error) throw new Error(error.message);
  return data;
};

const updateCycle = async (cycle: CycleFormSchema & { id: string }) => {
  const { data, error } = await DB.from('cycle')
    .update({
      ...cycle,
      purchased_date: cycle.purchased_date.toLocaleDateString()
    })
    .eq('id', cycle.id)
    .select(`*, users(email)`);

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

export {
  addNewCycle,
  deleteCycle,
  fetchCycles,
  updateCycle,
  type Cycle,
  type CycleFormProps,
  type CycleResponse
};
