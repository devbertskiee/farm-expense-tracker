import { CommonProps } from '@/types/common';
import { FC } from 'react';
import { cn } from '../lib/utils';

const PageContainer: FC<CommonProps> = ({ children, className }) => {
  return (
    <div className={cn('container flex mx-auto flex-col py-10 px-2 xl:px-0', className)}>
      {children}
    </div>
  );
};
export default PageContainer;
