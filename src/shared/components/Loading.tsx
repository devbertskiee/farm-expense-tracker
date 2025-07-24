import { ElementType, FC, PropsWithChildren } from 'react';
import { cn } from '../lib/utils';
import Spinner from './Spinner';

type LoadingProps = PropsWithChildren<{
  classNames?: string;
  asElement?: ElementType;
  loading: boolean;
  spinnerClass?: string;
  type?: 'default' | 'page';
}>;

const Loading: FC<LoadingProps> = ({
  loading,
  children,
  type = 'default',
  asElement: Component = 'div',
  classNames
}) => {
  return loading ? (
    <Component
      className={cn(
        'flex items-center justify-center',
        type === 'default' ? 'h-[100vh]' : 'h-[80vh]',
        classNames
      )}
    >
      <Spinner size='small' />
    </Component>
  ) : (
    <>{children}</>
  );
};

export default Loading;
