import { ElementType, FC, PropsWithChildren } from 'react';
import { cn } from '../lib/utils';
import Spinner from './Spinner';

type LoadingProps = PropsWithChildren<{
  classNames?: string;
  asElement?: ElementType;
  loading: boolean;
  spinnerClass?: string;
}>;

const Loading: FC<LoadingProps> = ({
  loading,
  children,
  asElement: Component = 'div',
  classNames
}) => {
  return loading ? (
    <Component className={cn('flex items-center justify-center h-[100vh]', classNames)}>
      <Spinner size='small' />
    </Component>
  ) : (
    <>{children}</>
  );
};

export default Loading;
