import { DataTable } from '@/shared/components/DataTable';
import PageContainer from '@/shared/components/PageContainer';
import { useParams } from 'react-router';

import Loading from '@/shared/components/Loading';
import { ModalDialog } from '@/shared/components/ModalDialog';
import { Button, Separator } from '@/shared/components/ui';
import { PlusIcon } from 'lucide-react';
import { useBoolean } from 'usehooks-ts';
import { expenseColumn } from './components/expenseColumn';
import ExpenseFormContainer from './components/ExpenseFormContainer';
import ExpenseStatistics from './components/ExpenseStatistics';
import { useExpenseCyclesQuery } from './service/queries';

const ExpenseDashboard = () => {
  const { value: openAddExpenseModal, setValue: setOpenAddExpenseModal } = useBoolean(false);
  const params = useParams();
  const cycleId = params.cycleId as string;
  const expenseCycleQuery = useExpenseCyclesQuery(cycleId);

  if (expenseCycleQuery.isPending) {
    return <Loading loading={true} type='page' />;
  }

  if (expenseCycleQuery.error) {
    return <div>{expenseCycleQuery.error.message}</div>;
  }

  return (
    <>
      <ModalDialog
        className='sm:top-[30%] top-[20%]'
        open={openAddExpenseModal}
        setOpen={setOpenAddExpenseModal}
        headerTitle='New Expense'
      >
        <ExpenseFormContainer
          cycleId={cycleId}
          open={openAddExpenseModal}
          setOpen={setOpenAddExpenseModal}
        />
      </ModalDialog>
      <PageContainer>
        <ExpenseStatistics expense={expenseCycleQuery.data} />
        <Separator className='my-3' />
        <Button className='ml-auto' variant='outline' onClick={() => setOpenAddExpenseModal(true)}>
          <PlusIcon className='text-accent-foreground' />
          New Expense
        </Button>
        <DataTable columns={expenseColumn} data={expenseCycleQuery.data} />
      </PageContainer>
    </>
  );
};

export default ExpenseDashboard;
