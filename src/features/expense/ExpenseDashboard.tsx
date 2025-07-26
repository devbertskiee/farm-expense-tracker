import { DataTable } from '@/shared/components/DataTable';
import PageContainer from '@/shared/components/PageContainer';
import { useParams } from 'react-router';

import Loading from '@/shared/components/Loading';
import { expenseColumn } from './components/column';
import { useExpenseCyclesQuery } from './service/queries';

const ExpenseDashboard = () => {
  const params = useParams();
  const cycleId = params.cycleId as string;
  const expenseCycleQuery = useExpenseCyclesQuery(cycleId);

  if (expenseCycleQuery.isPending) {
    return <Loading loading={true} type='page' />;
  }

  if (expenseCycleQuery.error) {
    return <div>{expenseCycleQuery.error.message}</div>;
  }

  console.log(expenseCycleQuery.data);
  return (
    <>
      <PageContainer>
        <div>Expense Dashboard</div>
        <DataTable columns={expenseColumn} data={expenseCycleQuery.data} />
      </PageContainer>
    </>
  );
};

export default ExpenseDashboard;
