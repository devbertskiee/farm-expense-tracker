import { DataTable } from '@/shared/components/DataTable';
import { useCyclesQuery } from './cycle-queries';
import { columns } from './components/Column';
import { NewCycle } from './NewCycle';

export const CycleDashboard = () => {
  const { cyclesData, hasCycleError, isCyclePending, cycleError } = useCyclesQuery();

  if (isCyclePending) {
    return <p>Loading..</p>;
  }

  if (hasCycleError) {
    return <p>{cycleError?.message}</p>;
  }

  return (
    <div className='container mx-auto py-10'>
      <NewCycle />
      <DataTable columns={columns} data={cyclesData || []} />
    </div>
  );
};
