import { StatisticInfo } from '@/types/common';
import { FC } from 'react';
import { Card, CardDescription, CardHeader, CardTitle } from './ui';

type CardStatisticProps = {
  statistic: StatisticInfo;
};

const CardStatistic: FC<CardStatisticProps> = ({ statistic }) => {
  return (
    <Card className='@container/card'>
      <CardHeader>
        <CardDescription>{statistic.title}</CardDescription>
        <CardTitle>{statistic.value}</CardTitle>
      </CardHeader>
    </Card>
  );
};

export default CardStatistic;
