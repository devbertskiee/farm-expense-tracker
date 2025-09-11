import { UserRole } from '@/types/auth';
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
    authority: [UserRole.ADMIN, UserRole.USER]
  },
  {
    key: 'cycle',
    path: '/cycles',
    element: lazy(() => import('@/features/cycle/CycleDashboard')),
    authority: [UserRole.ADMIN, UserRole.USER]
  },
  {
    key: 'cycleExpense',
    path: '/cycles/:cycleId',
    element: lazy(() => import('@/features/expense/ExpenseDashboard')),
    authority: [UserRole.ADMIN, UserRole.USER]
  }
];

export { protectedRoutes, publicRoutes };
