import { LOGO_URL } from '@/constants/app.constants';
import { PATH } from '@/shared/lib/path';
import { PiggyBank } from 'lucide-react';
import { ElementType } from 'react';

export type AppConfig = {
  name: string;
  authenticatedEntryPath: string;
  unAuthenticatedEntryPath: string;
  authPath: string;
  rootPath: string;
  logoUrl: string;
  icon: ElementType;
};

export const appConfig: AppConfig = {
  name: 'Piggy Beez',
  icon: PiggyBank,
  logoUrl: LOGO_URL,
  authenticatedEntryPath: PATH.toCycleDashboard(),
  unAuthenticatedEntryPath: '/login',
  authPath: '/auth',
  rootPath: '/'
};
