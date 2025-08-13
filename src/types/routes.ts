import { JSX, LazyExoticComponent, ReactNode } from 'react';

export const routePattern = {
  cycles: '/cycles/:cycleId',
  notes: '/notes/:slug'
};

export type RoutePattern = typeof routePattern;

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
