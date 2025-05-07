import { Button } from '@/shared/components/ui';
import { useCyclesQuery } from './cycle-queries';

export const CycleDashboard = () => {
  const { cyclesData, hasCycleError, cycleError, isCyclePending } = useCyclesQuery();

  if (isCyclePending) {
    return <p>Loading...</p>;
  }

  if (hasCycleError) {
    return <p>Error: {cycleError?.message}</p>;
  }

  return (
    <div className='p-4'>
      <div className='flex justify-between'>
        <h1>Cycles</h1>
        <Button>Add Cycle</Button>
      </div>
      <ul>
        {Array.isArray(cyclesData) &&
          cyclesData?.map((cycle) => <li key={cycle.id}>{cycle.cycle_name}</li>)}
      </ul>
    </div>
  );
};
