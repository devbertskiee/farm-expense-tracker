import { DataTable } from '@/shared/components/DataTable';
import { ModalDialog } from '@/shared/components/ModalDialog';
import { Button } from '@/shared/components/ui';
import { useCyclesByUserQuery } from '@/features/cycle/service/queries';
import { columns } from '@/features/cycle/components/Column';
import { CycleFormContainer } from '@/features/cycle/CycleFormContainer';
import { useBoolean } from 'usehooks-ts';
import { useStore } from '@/store/useStore';
import { PlusIcon } from 'lucide-react';

const CycleDashboard = () => {
  const currentUser = useStore.use.currentUser()!;
  const { value: open, setValue: setOpen } = useBoolean(false);
  const cyclesQuery = useCyclesByUserQuery(currentUser.id);

  if (cyclesQuery.isPending) {
    return <p>Loading..</p>;
  }

  if (cyclesQuery.isError) {
    return <p>{cyclesQuery.error.message}</p>;
  }

  return (
    <>
      <ModalDialog open={open} setOpen={setOpen} headerTitle='New Cycle'>
        <CycleFormContainer open={open} setOpen={setOpen} />
      </ModalDialog>
      <div className='container flex mx-auto flex-col py-10'>
        <Button className='ml-auto' onClick={() => setOpen(true)} variant='outline'>
          <PlusIcon className='text-accent-foreground' />
          New Cycle
        </Button>
        <DataTable columns={columns} data={cyclesQuery.data || []} />
      </div>
    </>
  );
};

export default CycleDashboard;
