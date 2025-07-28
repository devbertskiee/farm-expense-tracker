import { StatisticInfo } from '@/types/common';
import { FC } from 'react';
import { Card, CardDescription, CardHeader, CardTitle } from './ui';

type CardStatisticProps = {
  statistic: StatisticInfo;
};

const CardStatistic: FC<CardStatisticProps> = ({ statistic }) => {
  const { title, value, icon: Icon } = statistic;
  return (
    <Card className='@container/card'>
      <CardHeader className='flex flex-auto items-center justify-between'>
        <div className='flex flex-col gap-y-0.5'>
          <CardDescription>{title}</CardDescription>
          <CardTitle className='text-accent-foreground font-normal'>{value}</CardTitle>
        </div>
        <span className='text-accent-foreground'>{Icon && <Icon />}</span>
      </CardHeader>
    </Card>
  );
};

export default CardStatistic;
