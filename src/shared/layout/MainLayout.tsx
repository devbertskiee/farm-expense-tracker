import View from '@/routes/View';
import { AppSidebar } from '@/shared/components/sidebar/AppSidebar';
import { Separator, SidebarInset, SidebarProvider, SidebarTrigger } from '@/shared/components/ui';
import SiteNavigation from '../components/SiteNavigation';

const MainLayout = () => {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className='flex h-16 shrink-0 items-center gap-2 border-b'>
          <div className='flex items-center gap-2 px-3'>
            <SidebarTrigger />
            <Separator orientation='vertical' className='mr-2 h-4' />
            <SiteNavigation />
          </div>
        </header>
        <div className='flex flex-1 flex-col gap-4 p-4'>
          <div className='min-h-[100vh] flex-1 rounded-xl bg-muted/50 md:min-h-min'>
            <View />
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
};

export default MainLayout;
