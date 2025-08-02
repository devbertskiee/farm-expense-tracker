import { setCycleStatus, setHarvestId } from '@/features/cycle/service/api';
import { Tables } from '@/shared/db/database.types';
import { DB } from '@/shared/db/supabase-client';
import { HarvestFormSchema } from '../harvestFormSchema';

type HarvestTable = Tables<'harvest'>;

type HarvestIdQuery = {
  key: 'harvest';
  harvestId: string;
};
type CycleIdQuery = {
  key: 'cycle';
  cycleId: string;
};

const fetchHarvestList = async (query: HarvestIdQuery | CycleIdQuery) => {
  const queryValue = query.key === 'harvest' ? query.harvestId : query.cycleId;
  const { data, error } = await DB.from('harvest')
    .select('*')
    .eq(`${query.key === 'harvest' ? 'id' : 'cycleId'}`, queryValue);

  if (error) throw new Error(error.message);

  return data;
};

const createHarvest = async (harvest: HarvestFormSchema) => {
  const { data, error } = await DB.from('harvest')
    .insert({
      ...harvest,
      dateHarvested: harvest.dateHarvested.toLocaleDateString()
    })
    .select('*');

  if (error) throw new Error(error.message);

  // need to update the cycle status
  const harvestData = data[0];
  const [cycleStatus, harvestStatus] = await Promise.all([
    setCycleStatus(true, harvestData.cycleId),
    setHarvestId(harvestData.id, harvestData.cycleId)
  ]);

  if (cycleStatus && harvestStatus) {
    return data;
  }
};

const deleteHarvest = async (harvestId: string, cycleId: string) => {
  // need to update the cycle status
  const [cycleStatus, harvestStatus] = await Promise.all([
    setCycleStatus(false, cycleId),
    setHarvestId(null, cycleId)
  ]);

  if (!(cycleStatus && harvestStatus)) {
    throw new Error('Something went wrong updating the data!');
  }

  const { data, error } = await DB.from('harvest').delete().eq('id', harvestId).select();

  if (error) throw new Error(error.message);

  return data;
};

export { createHarvest, deleteHarvest, fetchHarvestList, type HarvestTable };
