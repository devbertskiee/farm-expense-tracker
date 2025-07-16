import { ComponentType } from 'react';

type AppRouteProps<T> = {
  component: ComponentType<T>;
};

const AppRoute = <T extends Record<string, unknown>>(props: AppRouteProps<T>) => {
  const { component: Component, ...otherProps } = props;

  return <Component {...(otherProps as T)} />;
};

export default AppRoute;
