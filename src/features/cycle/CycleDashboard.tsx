import { DataTable } from '@/shared/components/DataTable';
import { ModalDialog } from '@/shared/components/ModalDialog';
import { Button } from '@/shared/components/ui';
import { useCyclesByUserQuery } from '@/features/cycle/service/queries';
import { columns } from '@/features/cycle/components/Column';
import { CycleFormContainer } from '@/features/cycle/CycleFormContainer';
import { useBoolean } from 'usehooks-ts';
import { useStore } from '@/store/useStore';

export const CycleDashboard = () => {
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
      <div className='container mx-auto py-10'>
        <Button onClick={() => setOpen(true)} variant='outline'>
          New Cycle
        </Button>
        <DataTable columns={columns} data={cyclesQuery.data || []} />
      </div>
    </>
  );
};
