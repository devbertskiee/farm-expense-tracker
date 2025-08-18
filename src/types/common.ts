import { LucideIcon } from 'lucide-react';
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

export interface NavItem {
  title: string;
  url: string;
  icon?: LucideIcon;
  requiredRole: string[];
}
