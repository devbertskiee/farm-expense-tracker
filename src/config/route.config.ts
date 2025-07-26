import { Routes } from '@/types/routes';
import { lazy } from 'react';
import { appConfig } from './app.config';

const { authPath } = appConfig;

const publicRoutes: Routes = [
  {
    key: 'login',
    path: `/${authPath}/login`,
    element: lazy(() => import('@/features/auth/login/LoginPage')),
    authority: []
  }
];

const protectedRoutes: Routes = [
  {
    key: 'home',
    path: '/home',
    element: lazy(() => import('@/features/dashboard/pages/DashboardPage')),
    authority: ['admin']
  },
  {
    key: 'cycle',
    path: '/cycle/list',
    element: lazy(() => import('@/features/cycle/CycleDashboard')),
    authority: ['admin']
  },
  {
    key: 'cycleExpense',
    path: '/cycle/:cycleId/expense',
    element: lazy(() => import('@/features/expense/ExpenseDashboard')),
    authority: ['admin']
  }
];

export { protectedRoutes, publicRoutes };
