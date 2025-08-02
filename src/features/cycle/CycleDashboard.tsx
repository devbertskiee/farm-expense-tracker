import { cycleColumns } from '@/features/cycle/components/cycleColumn';
import { CycleFormContainer } from '@/features/cycle/CycleFormContainer';
import { useCyclesByUserQuery } from '@/features/cycle/service/queries';
import { DataTable } from '@/shared/components/DataTable';
import Loading from '@/shared/components/Loading';
import { ModalDialog } from '@/shared/components/ModalDialog';
import PageContainer from '@/shared/components/PageContainer';
import { Button, Separator } from '@/shared/components/ui';
import { useAppStore } from '@/store/useStore';
import { PlusIcon } from 'lucide-react';
import { useBoolean } from 'usehooks-ts';
import CycleStatistic from './components/CycleStatistic';

const CycleDashboard = () => {
  const currentUser = useAppStore.use.currentUser()!;
  const { value: open, setValue: setOpen } = useBoolean(false);
  const cyclesQuery = useCyclesByUserQuery(currentUser.id);

  if (cyclesQuery.isPending) {
    return <Loading loading={true} type='page' />;
  }

  if (cyclesQuery.isError) {
    return <p>{cyclesQuery.error.message}</p>;
  }

  return (
    <>
      <ModalDialog open={open} setOpen={setOpen} headerTitle='New Cycle'>
        <CycleFormContainer open={open} setOpen={setOpen} />
      </ModalDialog>
      <PageContainer>
        {cyclesQuery.data.length > 0 && <CycleStatistic />}
        <Separator className='my-3' />
        <Button className='ml-auto' onClick={() => setOpen(true)} variant='outline'>
          <PlusIcon className='text-accent-foreground' />
          New Cycle
        </Button>
        <DataTable columns={cycleColumns} data={cyclesQuery.data || []} />
      </PageContainer>
    </>
  );
};

export default CycleDashboard;
