import CardStatistic from '@/shared/components/CardStatistic';
import { cn } from '@/shared/lib/utils';
import { useAppStore } from '@/store/useStore';
import { CommonProps, StatisticInfo } from '@/types/common';
import { BanknoteArrowDown, PhilippinePeso, Syringe, Wheat } from 'lucide-react';
import { FC } from 'react';
type ExpenseStatisticsProps = CommonProps;
const ExpenseStatistics: FC<ExpenseStatisticsProps> = ({ className }) => {
  const isCycleHarvested = useAppStore.use.isCycleHarvested();
  const overAllExpense = useAppStore.use.overAllExpense();
  const totalInvested = useAppStore.use.totalInvested();
  const numberOfFeeds = useAppStore.use.totalNumberOfFeeds();
  const totalAmountOfFeeds = useAppStore.use.totalAmountOFeeds();
  const totalAmountOfMedicines = useAppStore.use.totalAmountOfMedicines();
  const totalAmountOfOtherExpense = useAppStore.use.totalAmountOfOtherExpenses();
  const netIncome = useAppStore.use.netIncome();
  const totalHarvestAmount = useAppStore.use.totalHarvestAmount();

  const expenseStatistics: StatisticInfo[] = [
    {
      id: 'overAllExpense',
      title: 'Total Expenses',
      value: overAllExpense,
      icon: PhilippinePeso
    },
    {
      id: 'totalInvested',
      title: 'Total Invested',
      value: totalInvested,
      icon: PhilippinePeso,
      hidden: !isCycleHarvested
    },
    {
      id: 'totalAmountHarvested',
      title: 'Total Harvest Amount',
      value: totalHarvestAmount,
      icon: PhilippinePeso,
      hidden: !isCycleHarvested
    },
    {
      id: 'netIncome',
      title: 'Net Income 💸',
      value: netIncome,
      icon: PhilippinePeso,
      hidden: !isCycleHarvested
    },
    {
      id: 'totalAmountOfFeeds',
      title: 'Total Amount of Feeds',
      value: totalAmountOfFeeds,
      icon: PhilippinePeso
    },
    {
      id: 'totalNumberOfFeeds',
      title: 'Number of Feeds',
      value: numberOfFeeds,
      icon: Wheat
    },
    {
      id: 'totalAmountofMeds',
      title: 'Total Amount of Medicines',
      value: totalAmountOfMedicines,
      icon: Syringe
    },
    {
      id: 'otherExpenses',
      title: 'Total Amount of Other Expense',
      value: totalAmountOfOtherExpense,
      icon: BanknoteArrowDown
    }
  ];

  return (
    <div className={cn('grid grid-cols-1 lg:px-0 lg:grid-cols-4 gap-3', className)}>
      {expenseStatistics.map(
        (stat) => !stat.hidden && <CardStatistic key={stat.id} statistic={stat} />
      )}
    </div>
  );
};

export default ExpenseStatistics;
