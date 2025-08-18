import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem
} from '@/shared/components/ui';
import { useAuthority } from '@/shared/hooks/useAuthority';
import { useAppStore } from '@/store/useStore';
import { NavItem } from '@/types/common';
import { FC } from 'react';
import { Link, useLocation } from 'react-router';

export type NavMainProps = {
  items: NavItem[];
};

const NavMain: FC<NavMainProps> = ({ items }) => {
  const location = useLocation();
  const currentUser = useAppStore.use.currentUser();

  return (
    <SidebarGroup>
      <SidebarGroupLabel>Features</SidebarGroupLabel>
      <SidebarMenu>
        {items.map((item) => {
          const roleMatched = useAuthority(currentUser?.user_metadata.role, item.requiredRole);
          return roleMatched ? (
            <SidebarMenuItem key={item.title}>
              <Link to={item.url}>
                <SidebarMenuButton tooltip={item.title} isActive={location.pathname === item.url}>
                  {item.icon && <item.icon />}
                  <span>{item.title}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ) : null;
        })}
      </SidebarMenu>
    </SidebarGroup>
  );
};

export default NavMain;
