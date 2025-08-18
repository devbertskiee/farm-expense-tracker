import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail
} from '@/shared/components/ui';
import { BookHeart, CalendarRange, Home } from 'lucide-react';
import { ComponentPropsWithRef, FC } from 'react';
import { Link } from 'react-router';

import { appConfig } from '@/config/app.config';
import NavMain from '@/shared/components/sidebar/NavMain';
import { NavUser } from '@/shared/components/sidebar/NavUser';
import { PATH } from '@/shared/lib/path';
import { UserRole } from '@/types/auth';
import { NavItem } from '@/types/common';

const navItems: NavItem[] = [
  {
    title: 'Dashboard',
    url: PATH.toDashboard(),
    icon: Home,
    requiredRole: [UserRole.ADMIN, UserRole.USER]
  },
  {
    title: 'Cycles',
    url: PATH.toCycleDashboard(),
    icon: CalendarRange,
    requiredRole: [UserRole.ADMIN, UserRole.USER]
  },
  {
    title: 'Notes',
    url: PATH.toNotesDashboard(),
    icon: BookHeart,
    requiredRole: [UserRole.ADMIN]
  }
];

const { name, icon: Icon } = appConfig;

export const AppSidebar: FC<ComponentPropsWithRef<typeof Sidebar>> = ({ ...props }) => {
  return (
    <Sidebar collapsible='icon' {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size='lg' asChild>
              <Link to={PATH.toDashboard()}>
                <div className='flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground'>
                  {Icon && <Icon className='size-4' />}
                </div>
                <div className='flex flex-col gap-0.5 leading-none'>
                  <span className='font-semibold'>{name}</span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={navItems} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
};
