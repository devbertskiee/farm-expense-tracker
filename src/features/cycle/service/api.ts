import { HarvestTable } from '@/features/harvest/service/api';
import { Tables } from '@/shared/db/database.types';
import { DB } from '@/shared/db/supabase-client';
import { QueryData } from '@supabase/supabase-js';
import { CycleFormSchema } from '../cycleFormSchema';

type CycleTable = Tables<'cycle'> & {
  harvest: Pick<HarvestTable, 'totalAmount' | 'dateHarvested'> | null;
  expense: { totalExpenseCount: number }[];
};

const fetchCycleById = async (cycleId: string) => {
  const { data, error } = await DB.from('cycle').select('*').eq('id', cycleId);

  if (error) throw new Error(error.message);

  return data;
};

const fetchCycles = async () => {
  const cyclesWithHarvestQuery = DB.from('cycle').select(
    `*, expense(totalExpenseCount:count), harvest:harvestId(totalAmount, dateHarvested)`
  );

  type CyclesWithHarvest = QueryData<typeof cyclesWithHarvestQuery>;

  const { data, error } = await cyclesWithHarvestQuery;

  if (error) throw new Error(error.message);

  const cyclesWithHarvest: CyclesWithHarvest = data;
  return cyclesWithHarvest;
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

const setCycleStatus = async (status: boolean, cyleId: string): Promise<boolean> => {
  const { error } = await DB.from('cycle')
    .update({
      isHarvested: status
    })
    .eq('id', cyleId);

  return error ? false : true;
};

const setHarvestId = async (harvestId: string | null, cycleId: string): Promise<boolean> => {
  const { error } = await DB.from('cycle')
    .update({
      harvestId
    })
    .eq('id', cycleId);

  return error ? false : true;
};

export {
  addNewCycle,
  deleteCycle,
  fetchCycleById,
  fetchCycles,
  setCycleStatus,
  setHarvestId,
  updateCycle,
  type CycleTable
};
