import { CommonProps } from '@/types/common';
import { ElementType, FC } from 'react';
import { cn } from '../lib/utils';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

type NotificationStatusProps = CommonProps & {
  title: string;
  description?: string;
  icon?: ElementType;
  iconClassName?: string;
};

const NotificationStatus: FC<NotificationStatusProps> = ({
  title,
  description,
  icon: Icon,
  className
}) => {
  return (
    <Alert variant='success' className={cn('mb-4', className)}>
      {Icon && <Icon />}

      <AlertTitle>{title}</AlertTitle>

      {description && (
        <AlertDescription className='text-muted-foreground lg:text-[13px]'>
          {description}
        </AlertDescription>
      )}
    </Alert>
  );
};

export default NotificationStatus;
