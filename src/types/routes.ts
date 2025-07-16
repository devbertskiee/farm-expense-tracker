import { JSX, LazyExoticComponent, ReactNode } from 'react';

export interface Meta {
  header?: string | ReactNode;
  headerContent?: boolean;
  extraHeader?: LazyExoticComponent<() => JSX.Element>;
  footer?: boolean;
}

export type Route = {
  key: string;
  path: string;
  element: LazyExoticComponent<<T extends Meta>(props: T) => JSX.Element>;
  authority: string[];
  meta?: Meta;
};

export type Routes = Route[];
