import CardStatistic from '@/shared/components/CardStatistic';
import { cn, filterDataBy, formatNumberToPeso, getTotalSumOf } from '@/shared/lib/utils';
import { CommonProps, StatisticInfo } from '@/types/common';
import { BanknoteArrowDown, PhilippinePeso, Syringe, Wheat } from 'lucide-react';
import { FC } from 'react';
import { ExpenseTable } from '../service/api';

type ExpenseStatisticsProps = CommonProps & {
  expense: ExpenseTable[];
};

const ExpenseStatistics: FC<ExpenseStatisticsProps> = ({ className, expense }) => {
  const filteredFeeds = filterDataBy(expense, 'expenseType', 'feeds');
  const filteredMedicine = filterDataBy(expense, 'expenseType', 'medicine');
  const filteredOtherExpense = filterDataBy(expense, 'expenseType', 'other');

  const expenseStatistics: StatisticInfo[] = [
    {
      id: 'totalExpenses',
      title: 'Overall Expenses',
      value: `₱ ${formatNumberToPeso(getTotalSumOf(expense, 'totalAmount'))}`,
      icon: PhilippinePeso
    },
    {
      id: 'totalNumberOfFeeds',
      title: 'Total Number of Feeds',
      value: getTotalSumOf(filteredFeeds, 'quantity').toString(),
      icon: Wheat
    },
    {
      id: 'totalAmountOfFeeds',
      title: 'Total Amount of Feeds',
      value: `₱ ${formatNumberToPeso(getTotalSumOf(filteredFeeds, 'totalAmount'))}`,
      icon: PhilippinePeso
    },
    {
      id: 'totalAmountofMeds',
      title: 'Total Amount of Medicines',
      value: `₱ ${formatNumberToPeso(getTotalSumOf(filteredMedicine, 'totalAmount'))}`,
      icon: Syringe
    },
    {
      id: 'otherExpenses',
      title: 'Total Amount of Other Expense',
      value: `₱ ${formatNumberToPeso(getTotalSumOf(filteredOtherExpense, 'totalAmount'))}`,
      icon: BanknoteArrowDown
    }
  ];

  return (
    expense.length > 0 && (
      <div className={cn('grid grid-cols-1 lg:px-0 lg:grid-cols-4 gap-3', className)}>
        {expenseStatistics.map((stat) => (
          <CardStatistic key={stat.id} statistic={stat} />
        ))}
      </div>
    )
  );
};

export default ExpenseStatistics;
