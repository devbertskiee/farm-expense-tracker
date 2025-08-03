import CardStatistic from '@/shared/components/CardStatistic';
import { cn } from '@/shared/lib/utils';
import { useAppStore } from '@/store/useStore';
import { CommonProps, StatisticInfo } from '@/types/common';
import { PhilippinePeso, PiggyBank, Recycle } from 'lucide-react';
import { FC } from 'react';

type CycleStatisticProps = CommonProps;

const CycleStatistic: FC<CycleStatisticProps> = ({ className }) => {
  const totalInitialCapital = useAppStore.use.totalInitialCapital();
  const totalNumberOfHeads = useAppStore.use.totalNumberOfHeads();
  const totalCycles = useAppStore.use.totalCycles();

  const cycleStatistics: StatisticInfo[] = [
    {
      id: 'totalCycles',
      title: 'Total Cycles',
      value: totalCycles,
      icon: Recycle
    },
    {
      id: 'totalInitialCapital',
      title: 'Current Active Capital',
      value: totalInitialCapital,
      icon: PhilippinePeso
    },
    {
      id: 'totalNumberOfHeads',
      title: 'Total Number of Heads',
      value: totalNumberOfHeads,
      icon: PiggyBank
    }
  ];

  return (
    <div className={cn('grid grid-cols-1 lg:px-0 lg:grid-cols-3 gap-3', className)}>
      {cycleStatistics.map((stat) => (
        <CardStatistic key={stat.id} statistic={stat} />
      ))}
    </div>
  );
};

export default CycleStatistic;
