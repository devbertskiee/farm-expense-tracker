import CardStatistic from '@/shared/components/CardStatistic';
import { cn, formatNumberToPeso, getTotalSumOf } from '@/shared/lib/utils';
import { CommonProps, StatisticInfo } from '@/types/common';
import { PhilippinePeso, PiggyBank, Recycle } from 'lucide-react';
import { FC } from 'react';
import { CycleTable } from '../service/api';

type CycleStatisticProps = CommonProps & {
  cycles: CycleTable[];
};

const CycleStatistic: FC<CycleStatisticProps> = ({ className, cycles }) => {
  const totalInitialCapital = getTotalSumOf(cycles, 'initialCapital');
  const totalNumberOfHeads = getTotalSumOf(cycles, 'numberOfHeads');

  const cycleStatistics: StatisticInfo[] = [
    {
      id: 'totalCycles',
      title: 'Total Cycles',
      value: cycles.length.toString(),
      icon: Recycle
    },
    {
      id: 'totalInitialCapital',
      title: 'Total Initial Capital',
      value: `₱ ${formatNumberToPeso(totalInitialCapital)}`,
      icon: PhilippinePeso
    },
    {
      id: 'totalNumberOfHeads',
      title: 'Total Number of Heads',
      value: totalNumberOfHeads.toString(),
      icon: PiggyBank
    }
  ];

  return (
    cycles.length > 0 && (
      <div className={cn('grid grid-cols-1 lg:px-0 lg:grid-cols-3 gap-3', className)}>
        {cycleStatistics.map((stat) => (
          <CardStatistic key={stat.id} statistic={stat} />
        ))}
      </div>
    )
  );
};

export default CycleStatistic;
