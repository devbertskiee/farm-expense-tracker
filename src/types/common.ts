import { CSSProperties, ElementType, ReactNode } from 'react';

export interface CommonProps {
  className?: string;
  children?: ReactNode;
  style?: CSSProperties;
}

export interface StatisticInfo {
  id: string;
  title: string;
  value: string;
  icon?: ElementType;
  hidden?: boolean;
}
