import { ComponentPropsWithRef, FC } from 'react';
import { Link } from 'react-router';
import { CalendarRange, Home } from 'lucide-react';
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
import { siteConfig } from '@/config';
import NavMain from '@/shared/components/sidebar/NavMain';
import { NavUser } from '@/shared/components/sidebar/NavUser';
import { PATH } from '@/shared/lib/path';

const navItems = [
  {
    title: 'Dashboard',
    url: PATH.toDashboard(),
    icon: Home
  },
  {
    title: 'Cycles',
    url: PATH.toCycleDashboard(),
    icon: CalendarRange
  }
];

export const AppSidebar: FC<ComponentPropsWithRef<typeof Sidebar>> = ({ ...props }) => {
  return (
    <Sidebar collapsible='icon' {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size='lg' asChild>
              <Link to={PATH.toDashboard()}>
                <div className='flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground'>
                  {siteConfig.icon && <siteConfig.icon className='size-4' />}
                </div>
                <div className='flex flex-col gap-0.5 leading-none'>
                  <span className='font-semibold'>{siteConfig.appName}</span>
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
